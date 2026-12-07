import { createHash } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { errorMessage, loadContent } from './content-loader.mjs';
import { collections } from './build-content.mjs';

/** @typedef {{ source: string, publicPath: string }} Asset */

const projectDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourceDirectory = path.join(projectDirectory, 'src');
const seedingDirectory = path.join(sourceDirectory, 'app', 'shared', 'seeding');
const generatedDirectory = path.join(sourceDirectory, 'generated');
const assetExtensions = new Set(['.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp', '.avif', '.bmp',
  '.tif', '.tiff', '.ico', '.pdf', '.doc', '.docx', '.xls', '.xlsx', '.ppt', '.pptx', '.odt', '.ods']);
const textExtensions = new Set(['.ts', '.html', '.scss', '.css', '.json', '.js', '.mjs', '.md', '.txt',
  '.webmanifest']);

/** @param {string} file */
function toProjectPath(file) {
  return path.relative(projectDirectory, file).split(path.sep).join('/');
}

/**
 * @param {string} directory
 * @returns {Promise<string[]>}
 */
async function listFiles(directory) {
  let entries;
  try {
    entries = await fs.readdir(directory, { withFileTypes: true });
  } catch (error) {
    throw new Error(`${directory}: ${errorMessage(error)}`, { cause: error });
  }
  /** @type {string[]} */
  const files = [];
  for (const entry of entries) {
    const file = path.join(directory, entry.name);
    if (entry.isFile()) files.push(file);
    else if (entry.isDirectory()) files.push(...await listFiles(file));
  }
  return files;
}

/**
 * @param {string} relativePath
 * @param {string[]} ignore
 */
function isIgnored(relativePath, ignore) {
  return ignore.some(pattern => {
    const extension = pattern.match(/^\*\*\/\*(\.[a-z0-9]+)$/i)?.[1];
    if (!extension) throw new Error(`angular.json: assets: niet-ondersteund ignore-patroon '${pattern}'`);
    return relativePath.toLowerCase().endsWith(extension.toLowerCase());
  });
}

/**
 * Reads every published image and document from the Angular build assets configuration.
 * @returns {Promise<Asset[]>}
 */
async function readAssets() {
  const config = JSON.parse(await fs.readFile(path.join(projectDirectory, 'angular.json'), 'utf8'));
  const project = Object.values(config.projects ?? {})[0];
  /** @type {unknown[]} */
  const entries = project?.architect?.build?.options?.assets ?? [];
  /** @type {Map<string, Asset>} */
  const assets = new Map();
  for (const entry of entries) {
    /** @type {{ input: string, output: string, ignore: string[] }} */
    let definition;
    if (typeof entry === 'string') {
      definition = { input: entry, output: path.posix.relative('src', entry), ignore: [] };
    } else if (entry && typeof entry === 'object' && 'input' in entry && 'output' in entry
      && typeof entry.input === 'string' && typeof entry.output === 'string') {
      const glob = 'glob' in entry ? entry.glob : '**/*';
      if (glob !== '**/*') throw new Error(`angular.json: assets: niet-ondersteund glob-patroon '${glob}'`);
      const ignore = 'ignore' in entry && Array.isArray(entry.ignore)
        ? entry.ignore.filter(/** @returns {item is string} */ item => typeof item === 'string') : [];
      definition = { input: entry.input, output: entry.output, ignore };
    } else {
      throw new Error('angular.json: assets: onbekende assetdefinitie');
    }
    const input = path.join(projectDirectory, definition.input);
    const isDirectory = (await fs.stat(input)).isDirectory();
    const files = isDirectory ? await listFiles(input) : [input];
    for (const file of files) {
      if (!assetExtensions.has(path.extname(file).toLowerCase())) continue;
      const relativePath = isDirectory ? path.relative(input, file).split(path.sep).join('/') : '';
      if (isIgnored(relativePath || path.basename(file), definition.ignore)) continue;
      const publicPath = isDirectory ? path.posix.join(definition.output, relativePath) : definition.output;
      assets.set(toProjectPath(file), { source: toProjectPath(file), publicPath });
    }
  }
  return [...assets.values()].sort((left, right) => left.source.localeCompare(right.source));
}

/**
 * @param {string} text
 * @param {Asset} asset
 */
function mentionsAsset(text, asset) {
  return [...new Set([asset.publicPath, encodeURI(asset.publicPath)])].some(publicPath => {
    const escaped = publicPath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(?<![\\w-])${escaped}(?![\\w.-])`).test(text);
  });
}

/**
 * @param {Map<string, string[]>} references
 * @param {string} source
 * @param {string} label
 */
function addReference(references, source, label) {
  const existing = references.get(source) ?? [];
  if (!existing.includes(label)) existing.push(label);
  references.set(source, existing);
}

/**
 * Finds references in validated Markdown content and in all source files under src.
 * @param {Asset[]} assets
 * @returns {Promise<Map<string, string[]>>}
 */
async function findReferences(assets) {
  /** @type {Map<string, string[]>} */
  const references = new Map();
  const store = await loadContent(collections);
  const contentDirectories = Object.values(collections).map(collection => collection.directory);

  for (const [collection, entries] of Object.entries(store)) {
    for (const entry of entries.values()) {
      const label = `${collection}: ${entry.id} (${entry.title})`;
      const text = JSON.stringify(entry);
      // Link entries store only a filename; the component prefixes the collection's asset path.
      const imageSource = 'imageName' in entry && typeof entry.imageName === 'string'
        ? toProjectPath(path.join(seedingDirectory, collection, 'images', entry.imageName)) : undefined;
      for (const asset of assets) {
        if (asset.source === imageSource || mentionsAsset(text, asset)) {
          addReference(references, asset.source, label);
        }
      }
    }
  }

  const codeFiles = (await listFiles(sourceDirectory)).filter(file =>
    textExtensions.has(path.extname(file).toLowerCase())
    && !file.startsWith(generatedDirectory + path.sep)
    && !contentDirectories.some(directory => file.startsWith(directory + path.sep)));
  for (const file of codeFiles) {
    const text = await fs.readFile(file, 'utf8');
    for (const asset of assets) {
      if (mentionsAsset(text, asset)) addReference(references, asset.source, `code: ${toProjectPath(file)}`);
    }
  }
  return references;
}

/**
 * @param {string[]} args
 * @returns {{ type: 'asset' | 'file', value: string } | undefined}
 */
function parseArguments(args) {
  if (args.length === 0) return undefined;
  const [option, value] = args;
  if (args.length !== 2 || (option !== '--asset' && option !== '--file') || !value?.trim()) {
    throw new Error("argumenten: gebruik geen argumenten voor alle assets, '--asset <pad-of-bestandsnaam>' "
      + "of '--file <lokaal-bestand>'.");
  }
  if (option === '--file') return { type: 'file', value: path.resolve(value.trim()) };
  const asset = value.trim().replace(/\\/g, '/').replace(/^\.?\/+/, '');
  if (/^[a-z]:/i.test(asset) || asset.split('/').includes('..')) {
    throw new Error(`argumenten: ongeldig assetpad '${value}'.`);
  }
  return { type: 'asset', value: asset };
}

/** @param {string} file */
async function hashFile(file) {
  try {
    return createHash('sha256').update(await fs.readFile(file)).digest('hex');
  } catch (error) {
    throw new Error(`${file}: ${errorMessage(error)}`, { cause: error });
  }
}

/**
 * Matches a project path, a path suffix such as links/images/x.png, a public path or a filename.
 * @param {Asset} asset
 * @param {string} query
 * @param {boolean} caseSensitive
 */
function matchesQuery(asset, query, caseSensitive) {
  /** @param {string} value */
  const normalize = value => caseSensitive ? value : value.toLowerCase();
  const source = normalize(asset.source);
  const value = normalize(query);
  return source === value || source.endsWith(`/${value}`) || normalize(asset.publicPath) === value;
}

/**
 * @param {Asset} asset
 * @param {Map<string, string[]>} references
 */
function printAsset(asset, references) {
  const usedBy = references.get(asset.source) ?? [];
  console.log(`[assets] ${asset.source} -> ${asset.publicPath} | ${usedBy.length} verwijzingen`);
  for (const label of usedBy) console.log(`[assets] - ${label}`);
  if (usedBy.length === 0) console.log('[assets] - geen huidige verwijzingen');
}

async function checkAssetUsage() {
  const request = parseArguments(process.argv.slice(2));
  const assets = await readAssets();
  const references = await findReferences(assets);

  if (request === undefined) {
    console.log('[assets] Bronbestand -> publiek pad | aantal verwijzingen');
    for (const asset of assets) printAsset(asset, references);
    const unused = assets.filter(asset => !references.has(asset.source)).length;
    console.log(`[assets] Totaal: ${assets.length} afbeeldingen/documenten, ${unused} zonder verwijzingen.`);
    return;
  }

  if (request.type === 'file') {
    const hash = await hashFile(request.value);
    console.log(`[assets] Vergelijk inhoud van: ${request.value}`);
    /** @type {Asset[]} */
    const identical = [];
    for (const asset of assets) {
      if (await hashFile(path.join(projectDirectory, asset.source)) === hash) identical.push(asset);
    }
    if (identical.length === 0) console.log('[assets] Identiek bestand: geen; dit bestand bestaat nog niet in de app.');
    for (const asset of identical) {
      console.log('[assets] Identiek bestand: aanwezig');
      printAsset(asset, references);
    }
    return;
  }

  const query = request.value;
  const matches = assets.filter(asset => matchesQuery(asset, query, false));
  console.log(`[assets] Gevraagd: ${query}`);
  if (matches.length === 0) {
    console.log('[assets] Bestand: ontbreekt');
    console.log('[assets] Verwijzingen: 0');
    return;
  }
  if (matches.length > 1) console.log('[assets] Meerdere bestanden komen overeen:');
  for (const asset of matches) {
    console.log(`[assets] Bestand: ${matchesQuery(asset, query, true)
      ? 'aanwezig (exacte bestandsnaam)'
      : `aanwezig als "${asset.source}" (gebruik exact deze hoofdletters)`}`);
    printAsset(asset, references);
  }
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  try {
    await checkAssetUsage();
  } catch (error) {
    console.error(`[assets] ${errorMessage(error)}`);
    process.exitCode = 1;
  }
}
