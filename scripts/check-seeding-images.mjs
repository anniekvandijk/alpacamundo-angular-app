import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { errorMessage, loadContent } from './content-loader.mjs';
import { collections } from './build-content.mjs';

const projectDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const seedingDirectory = path.join(projectDirectory, 'src', 'app', 'shared', 'seeding');

/**
 * @param {string[]} args
 * @returns {string | undefined}
 */
function parseImageArgument(args) {
  if (args.length === 0) return undefined;
  if (args.length !== 2 || args[0] !== '--image' || !args[1].trim()) {
    throw new Error("argumenten: gebruik geen argumenten voor alle afbeeldingen of '--image <pad-of-bestandsnaam>'.");
  }
  const image = args[1].replace(/\\/g, '/').replace(/^\.\/+/, '');
  if (image.startsWith('/') || /^[a-z]:/i.test(image) || image.split('/').includes('..')) {
    throw new Error(`[images] Ongeldig afbeeldingspad: ${args[1]}`);
  }
  return image;
}

/**
 * @param {string} directory
 * @returns {Promise<string[]>}
 */
async function findImageDirectories(directory) {
  let entries;
  try {
    entries = await fs.readdir(directory, { withFileTypes: true });
  } catch (error) {
    throw new Error(`${directory}: seeding: ${errorMessage(error)}`, { cause: error });
  }
  const directories = [];
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const childDirectory = path.join(directory, entry.name);
    if (entry.name.toLowerCase() === 'images') directories.push(childDirectory);
    directories.push(...await findImageDirectories(childDirectory));
  }
  return directories;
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
    throw new Error(`${directory}: images: ${errorMessage(error)}`, { cause: error });
  }
  const files = [];
  for (const entry of entries) {
    const file = path.join(directory, entry.name);
    if (entry.isFile()) files.push(file);
    else if (entry.isDirectory()) files.push(...await listFiles(file));
  }
  return files;
}

/**
 * @param {Map<string, { collection: string, id: string, title: string }[]>} references
 * @param {string} imagePath
 * @param {{ collection: string, id: string, title: string }} reference
 */
function addReference(references, imagePath, reference) {
  const normalizedPath = imagePath.replace(/\\/g, '/');
  const existing = references.get(normalizedPath) ?? [];
  if (!existing.some(item => item.collection === reference.collection && item.id === reference.id)) {
    existing.push(reference);
    references.set(normalizedPath, existing);
  }
}

/**
 * @param {string} value
 * @returns {string | undefined}
 */
function getSeededImagePath(value) {
  const source = value.trim().replace(/&amp;/g, '&').replace(/^[./]+/, '');
  const match = source.match(/^assets\/seeding\/(.+?)(?:[?#].*)?$/i);
  if (!match?.[1]) return undefined;
  let relativePath;
  try {
    relativePath = decodeURIComponent(match[1]);
  } catch {
    return undefined;
  }
  const normalizedPath = path.posix.normalize(relativePath);
  return normalizedPath.startsWith('../') || normalizedPath === '..' ? undefined : normalizedPath;
}

/**
 * @param {Map<string, { collection: string, id: string, title: string }[]>} references
 * @param {string} imagePath
 */
function printImageReferences(references, imagePath) {
  const usedBy = references.get(imagePath) ?? [];
  console.log(`[images] ${imagePath} | ${usedBy.length} verwijzingen`);
  for (const { collection, id, title } of usedBy) {
    console.log(`[images] - ${collection}: ${id} (${title})`);
  }
  if (usedBy.length === 0) console.log('[images] - geen huidige verwijzingen');
}

async function checkSeedingImages() {
  const requestedImage = parseImageArgument(process.argv.slice(2));
  const store = await loadContent(collections);
  const imageDirectories = await findImageDirectories(seedingDirectory);
  const images = (await Promise.all(imageDirectories.map(listFiles))).flat()
    .map(file => ({
      file,
      path: path.relative(seedingDirectory, file).split(path.sep).join('/')
    }))
    .sort((left, right) => left.path.localeCompare(right.path));
  /** @type {Map<string, { collection: string, id: string, title: string }[]>} */
  const references = new Map();

  for (const [collection, entries] of Object.entries(store)) {
    for (const entry of entries.values()) {
      const reference = { collection, id: entry.id, title: entry.title };
      if ('imageName' in entry && typeof entry.imageName === 'string') {
        addReference(references, `${collection}/images/${entry.imageName}`, reference);
      }
      for (const match of entry.body.matchAll(/\bsrc\s*=\s*(["'])(.*?)\1/gi)) {
        const imagePath = match[2] ? getSeededImagePath(match[2]) : undefined;
        if (imagePath) addReference(references, imagePath, reference);
      }
    }
  }

  if (requestedImage === undefined) {
    console.log('[images] Bestand | aantal pagina\'s | gebruikt door');
    for (const image of images) printImageReferences(references, image.path);
    if (images.length === 0) console.log('[images] Geen afbeeldingsbestanden gevonden in seeding-mappen.');
    return;
  }

  const matches = requestedImage.includes('/')
    ? images.filter(image => image.path.toLowerCase() === requestedImage.toLowerCase())
    : images.filter(image => path.posix.basename(image.path).toLowerCase() === requestedImage.toLowerCase());
  console.log(`[images] Gevraagd: ${requestedImage}`);
  if (matches.length === 0) {
    console.log('[images] Bestand: ontbreekt');
    console.log('[images] Verwijzingen: 0');
    console.log('[images] - geen huidige verwijzingen');
    return;
  }
  if (matches.length > 1) console.log('[images] Meerdere bestanden met deze naam:');
  for (const image of matches) {
    const requestedPathMatches = requestedImage.includes('/')
      ? image.path === requestedImage
      : path.posix.basename(image.path) === requestedImage;
    console.log(`[images] Bestand: ${requestedPathMatches
      ? 'aanwezig (exacte bestandsnaam)'
      : `aanwezig als "${image.path}" (gebruik exact dit pad)`}`);
    printImageReferences(references, image.path);
  }
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  try {
    await checkSeedingImages();
  } catch (error) {
    console.error(`[images] ${errorMessage(error)}`);
    process.exitCode = 1;
  }
}
