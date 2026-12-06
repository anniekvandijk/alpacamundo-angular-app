import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { errorMessage, loadContent } from './content-loader.mjs';
import { collections } from './build-content.mjs';

const projectDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const imagesDirectory = path.join(projectDirectory, 'src', 'app', 'shared', 'seeding', 'links', 'images');

/**
 * @param {string[]} args
 * @returns {string | undefined}
 */
function parseImageArgument(args) {
  if (args.length === 0) return undefined;
  if (args.length !== 2 || args[0] !== '--image'
    || !args[1].trim() || /[\\/]/.test(args[1])) {
    throw new Error("argumenten: gebruik geen argumenten voor alle afbeeldingen of '--image <bestandsnaam>'.");
  }
  return args[1];
}

async function checkImages() {
  const requestedImage = parseImageArgument(process.argv.slice(2));
  const store = await loadContent(collections);
  let directoryEntries;
  try {
    directoryEntries = await fs.readdir(imagesDirectory, { withFileTypes: true });
  } catch (error) {
    throw new Error(`${imagesDirectory}: images: ${errorMessage(error)}`, { cause: error });
  }
  const imageNames = directoryEntries.filter(entry => entry.isFile()).map(entry => entry.name).sort();
  /** @type {Map<string, { id: string, title: string }[]>} */
  const references = new Map();
  for (const { id, title, imageName } of store.links.values()) {
    const links = references.get(imageName) ?? [];
    links.push({ id, title });
    references.set(imageName, links);
  }

  if (requestedImage === undefined) {
    console.log('[images] Bestand | aantal links | gebruikt door');
    for (const imageName of imageNames) {
      const links = references.get(imageName) ?? [];
      const usedBy = links.length === 0
        ? 'geen links'
        : links.map(({ id, title }) => `${id} (${title})`).join('; ');
      console.log(`[images] ${imageName} | ${links.length} | ${usedBy}`);
    }
    if (imageNames.length === 0) console.log('[images] Geen afbeeldingsbestanden gevonden.');
    return;
  }

  const actualImageName = imageNames.find(name => name === requestedImage)
    ?? imageNames.find(name => name.toLowerCase() === requestedImage.toLowerCase());
  const links = actualImageName ? references.get(actualImageName) ?? [] : [];
  console.log(`[images] Gevraagd: ${requestedImage}`);
  console.log(`[images] Bestand: ${actualImageName
    ? actualImageName === requestedImage
      ? 'aanwezig (exacte bestandsnaam)'
      : `aanwezig als "${actualImageName}" (gebruik exact deze hoofdletters)`
    : 'ontbreekt'}`);
  console.log(`[images] Verwijzingen: ${links.length}`);
  for (const { id, title } of links) console.log(`[images] - ${id} (${title})`);
  if (links.length === 0) console.log('[images] - geen huidige linkverwijzingen');
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  try {
    await checkImages();
  } catch (error) {
    console.error(`[images] ${errorMessage(error)}`);
    process.exitCode = 1;
  }
}
