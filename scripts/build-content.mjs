import fs from 'node:fs/promises';
import { watch } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { randomUUID } from 'node:crypto';
import { spawn } from 'node:child_process';
import { ContentValidationError, errorMessage, loadContent } from './content-loader.mjs';

/** @typedef {import('../src/app/features/links/models/link.model.js').Link} Link */
/** @typedef {import('../src/app/features/infopages/models/infopage.model.js').Infopage} Infopage */
/** @typedef {import('./content-loader.mjs').MarkdownEntry} MarkdownEntry */

const projectDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const linksDirectory = path.join(projectDirectory, 'src', 'app', 'shared', 'seeding', 'links');
const imagesDirectory = path.join(linksDirectory, 'images');
const infopagesDirectory = path.join(projectDirectory, 'src', 'app', 'shared', 'seeding', 'infopages');
const infopageImagesDirectory = path.join(infopagesDirectory, 'images');
const infopageDocumentsDirectory = path.join(infopagesDirectory, 'documents');
const outputFile = path.join(projectDirectory, 'src', 'generated', 'content-index.ts');
const linkFields = ['id', 'title', 'url', 'linkType', 'imageName'];
const infopageFields = ['id', 'categories', 'created', 'tags', 'title', 'changed'];
const infopageImagesPrefix = 'assets/seeding/infopages/images/';
const infopageDocumentsPrefix = 'assets/seeding/infopages/documents/';

/** @param {unknown} value @returns {value is Record<string, unknown>} */
function isMetadata(value) {
  return value !== null && typeof value === 'object'
    && (Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null);
}

/**
 * @param {Record<string, unknown>} metadata
 * @param {string} field
 * @param {string} file
 */
function requiredString(metadata, field, file) {
  const value = metadata[field];
  if (typeof value !== 'string' || !value.trim()) {
    throw new ContentValidationError(file, field, 'verplicht, vul een niet-lege tekstwaarde in');
  }
  return value;
}

/**
 * @param {MarkdownEntry} entry
 * @param {Set<string>} images
 * @returns {Promise<Link>}
 */
async function createLink({ file, metadata, body, html }, images) {
  if (!isMetadata(metadata)) {
    throw new ContentValidationError(file, 'frontmatter', 'verwacht een object met de verplichte velden');
  }
  for (const field of Object.keys(metadata)) {
    if (!linkFields.includes(field)) {
      throw new ContentValidationError(file, field, 'onbekend linkveld');
    }
  }
  const id = requiredString(metadata, 'id', file);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) {
    throw new ContentValidationError(file, 'id', 'verwacht een slug met kleine letters, cijfers en enkele koppeltekens');
  }
  if (id !== path.basename(file, '.md')) {
    throw new ContentValidationError(file, 'id', 'de slug moet gelijk zijn aan de bestandsnaam zonder .md');
  }
  const title = requiredString(metadata, 'title', file);
  const url = requiredString(metadata, 'url', file);
  const linkType = requiredString(metadata, 'linkType', file);
  const imageName = requiredString(metadata, 'imageName', file);
  let parsedUrl;
  try {
    parsedUrl = new URL(url);
  } catch (error) {
    if (!(error instanceof TypeError)) throw error;
    throw new ContentValidationError(file, 'url', 'verwacht een geldige absolute HTTPS-URL', error);
  }
  if (parsedUrl.protocol !== 'https:' || !/^https:\/\//i.test(url)) {
    throw new ContentValidationError(file, 'url', 'verwacht een absolute HTTPS-URL');
  }
  if (/[\\/]/.test(imageName) || !images.has(imageName)) {
    throw new ContentValidationError(file, 'imageName',
      'verwacht een bestaande bestandsnaam uit images, met exact dezelfde hoofdletters');
  }
  let image;
  try {
    image = await fs.stat(path.join(imagesDirectory, imageName));
  } catch (error) {
    throw new ContentValidationError(file, 'imageName', errorMessage(error), error);
  }
  if (!image.isFile() || image.size === 0) {
    throw new ContentValidationError(file, 'imageName', 'het afbeeldingsbestand is leeg of geen bestand');
  }
  if (!body.trim()) {
    throw new ContentValidationError(file, 'body', 'verplicht, voeg Markdown of HTML onder de frontmatter toe');
  }
  return { id, title, url, linkType, imageName, body: html };
}

/**
 * @param {unknown} value
 * @param {string} field
 * @param {string} file
 * @returns {string[]}
 */
function requiredStringArray(value, field, file) {
  if (!Array.isArray(value) || value.some(item => typeof item !== 'string')) {
    throw new ContentValidationError(file, field, 'verwacht een lijst met tekstwaarden');
  }
  return value;
}

/**
 * @param {unknown} value
 * @param {string} field
 * @param {string} file
 * @returns {string[] | null}
 */
function nullableStringArray(value, field, file) {
  return value === null ? null : requiredStringArray(value, field, file);
}

/**
 * @param {string} body
 * @param {string} file
 * @param {Set<string>} images
 * @param {Set<string>} documents
 */
async function validateLocalInfopageAssets(body, file, images, documents) {
  for (const match of body.matchAll(/\b(src|href)\s*=\s*(["'])(.*?)\2/gi)) {
    const attribute = match[1]?.toLowerCase();
    const value = match[3];
    if (!attribute || value === undefined) continue;
    const asset = attribute === 'src' && value.startsWith(infopageImagesPrefix)
      ? {
        directory: infopageImagesDirectory,
        names: images,
        name: value.slice(infopageImagesPrefix.length),
        field: 'images'
      }
      : attribute === 'href' && value.startsWith(infopageDocumentsPrefix)
        ? {
          directory: infopageDocumentsDirectory,
          names: documents,
          name: value.slice(infopageDocumentsPrefix.length),
          field: 'documents'
        }
        : undefined;
    if (!asset) continue;
    if (!asset.name || /[\\/]/.test(asset.name) || !asset.names.has(asset.name)) {
      throw new ContentValidationError(file, 'body',
        `verwijst naar een ontbrekend bestand in ${asset.field}: ${value}`);
    }
    let stat;
    try {
      stat = await fs.stat(path.join(asset.directory, asset.name));
    } catch (error) {
      throw new ContentValidationError(file, 'body', errorMessage(error), error);
    }
    if (!stat.isFile() || stat.size === 0) {
      throw new ContentValidationError(file, 'body', `het lokale bestand is leeg of geen bestand: ${value}`);
    }
  }
}

/**
 * @param {MarkdownEntry} entry
 * @param {Set<string>} images
 * @param {Set<string>} documents
 * @returns {Promise<Infopage>}
 */
async function createInfopage({ file, metadata, body, html }, images, documents) {
  if (!isMetadata(metadata)) {
    throw new ContentValidationError(file, 'frontmatter', 'verwacht een object met de verplichte velden');
  }
  for (const field of Object.keys(metadata)) {
    if (!infopageFields.includes(field)) {
      throw new ContentValidationError(file, field, 'onbekend infopageveld');
    }
  }
  const id = requiredString(metadata, 'id', file);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) {
    throw new ContentValidationError(file, 'id', 'verwacht een slug met kleine letters, cijfers en enkele koppeltekens');
  }
  if (id !== path.basename(file, '.md')) {
    throw new ContentValidationError(file, 'id', 'de slug moet gelijk zijn aan de bestandsnaam zonder .md');
  }
  const title = requiredString(metadata, 'title', file);
  const categories = requiredStringArray(metadata.categories, 'categories', file);
  const created = requiredString(metadata, 'created', file);
  const tags = nullableStringArray(metadata.tags, 'tags', file);
  const changed = requiredString(metadata, 'changed', file);
  if (!body.trim()) {
    throw new ContentValidationError(file, 'body', 'verplicht, voeg HTML of Markdown onder de frontmatter toe');
  }
  await validateLocalInfopageAssets(body, file, images, documents);
  return { id, title, categories, created, tags, changed, body: html };
}

/** @param {string} directory @param {string} field */
async function readAssetNames(directory, field) {
  try {
    return new Set((await fs.readdir(directory, { withFileTypes: true }))
      .filter(file => file.isFile()).map(file => file.name));
  } catch (error) {
    throw new ContentValidationError(directory, field, errorMessage(error), error);
  }
}

/** @type {{
 *   links: import('./content-loader.mjs').Collection<Link>,
 *   infopages: import('./content-loader.mjs').Collection<Infopage>
 * }} */
export const collections = {
  links: {
    directory: path.join(linksDirectory, 'items'),
    model: { name: 'Link', from: 'src/app/features/links/models/link.model' },
    watchDirectories: [imagesDirectory],
    async prepare() {
      /** @type {Set<string>} */
      let images;
      try {
        images = new Set((await fs.readdir(imagesDirectory, { withFileTypes: true }))
          .filter(file => file.isFile()).map(file => file.name));
      } catch (error) {
        throw new ContentValidationError(imagesDirectory, 'images', errorMessage(error), error);
      }
      return entry => createLink(entry, images);
    }
  },
  infopages: {
    directory: path.join(infopagesDirectory, 'items'),
    model: { name: 'Infopage', from: 'src/app/features/infopages/models/infopage.model' },
    watchDirectories: [infopageImagesDirectory, infopageDocumentsDirectory],
    async prepare() {
      const images = await readAssetNames(infopageImagesDirectory, 'images');
      const documents = await readAssetNames(infopageDocumentsDirectory, 'documents');
      return entry => createInfopage(entry, images, documents);
    }
  }
};

/**
 * @param {Record<string, import('./content-loader.mjs').Collection<{ id: string }>>} [definitions]
 * @param {string} [destination]
 */
export async function buildContent(definitions = collections, destination = outputFile) {
  const store = await loadContent(definitions);
  const names = Object.keys(definitions).sort();
  /** @type {Map<string, string>} */
  const ids = new Map();
  for (const name of names) {
    for (const id of store[name].keys()) {
      const normalizedId = id.toLowerCase();
      const file = path.join(definitions[name].directory, `${id}.md`);
      const previous = ids.get(normalizedId);
      if (previous) {
        throw new ContentValidationError(file, 'id', `ID ${id} bestaat ook in ${previous}`);
      }
      ids.set(normalizedId, file);
    }
  }
  const imports = [...new Set(names.map(name => {
    const model = definitions[name].model;
    return `import type { ${model.name} } from ${JSON.stringify(model.from)};`;
  }))];
  const fields = names.map(name =>
    `  ${JSON.stringify(name)}: Record<string, ${definitions[name].model.name}>;`);
  const objects = names.map(name => {
    const entries = [...store[name]].sort(([left], [right]) => left < right ? -1 : left > right ? 1 : 0);
    const items = entries.map(([id, entry]) => {
      const literal = JSON.stringify(entry, null, 2).replace(/\n/g, '\n    ');
      return `    [${JSON.stringify(id)}]: ${literal}`;
    });
    return `  [${JSON.stringify(name)}]: {\n${items.join(',\n')}\n  }`;
  });
  const content = '// Generated from Markdown by build-content.mjs. Do not edit by hand.\n'
    + `${imports.join('\n')}\n\nexport const CONTENT: {\n${fields.join('\n')}\n} = {\n`
    + `${objects.join(',\n')}\n};\n`;
  let previous;
  try {
    previous = await fs.readFile(destination, 'utf8');
  } catch (error) {
    if (!(error instanceof Error && 'code' in error && error.code === 'ENOENT')) {
      throw new Error(`${destination}: output: ${errorMessage(error)}`, { cause: error });
    }
  }
  if (content !== previous) {
    const temporary = `${destination}.${randomUUID()}.tmp`;
    try {
      await fs.mkdir(path.dirname(destination), { recursive: true });
      await fs.writeFile(temporary, content, { flag: 'wx' });
      await fs.rename(temporary, destination);
    } catch (error) {
      throw new Error(`${destination}: output: ${errorMessage(error)}`, { cause: error });
    } finally {
      try {
        await fs.rm(temporary, { force: true });
      } catch (error) {
        throw new Error(`${temporary}: output: ${errorMessage(error)}`, { cause: error });
      }
    }
  }
  console.log(`[content] ${names.map(name => `${name}: ${store[name].size}`).join('; ')}; `
    + (content === previous ? 'objecten ongewijzigd.' : 'contentindex bijgewerkt.'));
  return store;
}

/** @param {string[]} args */
async function runAngular(args) {
  /** @type {import('node:fs').FSWatcher[]} */
  const watchers = [];
  /** @type {import('node:child_process').ChildProcess | undefined} */
  let child;
  /** @type {ReturnType<typeof setTimeout> | undefined} */
  let timer;
  let stopping = false;
  let failed = false;
  let initializing = true;
  let generating = false;
  let changed = false;

  function cleanup() {
    clearTimeout(timer);
    watchers.forEach(watcher => watcher.close());
    process.removeListener('SIGINT', interrupt);
    process.removeListener('SIGTERM', terminate);
  }

  /** @param {NodeJS.Signals} [signal] */
  function stop(signal = 'SIGTERM') {
    stopping = true;
    cleanup();
    if (child && child.exitCode === null && child.signalCode === null) child.kill(signal);
  }

  function interrupt() { stop('SIGINT'); }
  function terminate() { stop('SIGTERM'); }

  /** @param {unknown} error */
  function fatal(error) {
    console.error(`[content] ${errorMessage(error)}`);
    failed = true;
    process.exitCode = 1;
    stop();
  }

  async function regenerate() {
    if (generating || stopping || !changed) return;
    clearTimeout(timer);
    generating = true;
    try {
      do {
        changed = false;
        try {
          await buildContent();
        } catch (error) {
          if (!(error instanceof ContentValidationError)) {
            fatal(error);
            return;
          }
          console.error(`[content] ${error.message}\n[content] Wijziging niet verwerkt; `
            + 'de laatste geldige contentindex blijft behouden.');
        }
      } while (changed && !stopping);
    } finally {
      generating = false;
    }
  }

  function schedule() {
    changed = true;
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (!initializing) void regenerate().catch(fatal);
    }, 150);
  }

  try {
    process.once('SIGINT', interrupt);
    process.once('SIGTERM', terminate);
    if (args[0] === 'serve' || args.includes('--watch') || args.includes('--watch=true')) {
      const directories = new Set(Object.values(collections)
        .flatMap(collection => [collection.directory, ...(collection.watchDirectories ?? [])]));
      for (const directory of directories) {
        watchers.push(watch(directory, schedule).on('error',
          error => fatal(new Error(`${directory}: watch: ${errorMessage(error)}`, { cause: error }))));
      }
    }
    await buildContent();
    initializing = false;
    if (changed) await regenerate();
    if (stopping) return;
    const cli = path.join(projectDirectory, 'node_modules', '@angular', 'cli', 'bin', 'ng.js');
    child = spawn(process.execPath, [cli, ...args], { cwd: projectDirectory, stdio: 'inherit' });
    child.once('error', fatal);
    child.once('exit', (code, signal) => {
      process.exitCode = failed ? 1 : stopping ? 0 : code ?? (signal === 'SIGINT' ? 130 : 1);
      stopping = true;
      cleanup();
    });
  } catch (error) {
    stop();
    throw error;
  }
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  try {
    const args = process.argv.slice(2);
    if (args.length === 0) await buildContent();
    else if (args[0] === 'serve' || args[0] === 'build') await runAngular(args);
    else throw new Error(`command: onbekende opdracht '${args[0]}'; verwacht build of serve.`);
  } catch (error) {
    console.error(`[content] ${errorMessage(error)}`);
    process.exitCode = 1;
  }
}
