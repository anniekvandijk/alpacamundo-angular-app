import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';

/** @typedef {{ file: string, metadata: unknown, body: string, html: string }} MarkdownEntry */

/**
 * @template {{ id: string }} T
 * @typedef {{
 *   directory: string,
 *   model: { name: string, from: string },
 *   watchDirectories?: string[],
 *   prepare: () => Promise<(entry: MarkdownEntry) => T | Promise<T>>
 * }} Collection
 */

export class ContentValidationError extends Error {
  /**
   * @param {string} file
   * @param {string} field
   * @param {string} message
   * @param {unknown} [cause]
   */
  constructor(file, field, message, cause) {
    super(`${file}: ${field}: ${message}`, { cause });
    this.name = 'ContentValidationError';
  }
}

/** @param {unknown} error */
export function errorMessage(error) {
  return error instanceof Error ? error.message : String(error);
}

/**
 * @template {{ id: string }} T
 * @param {Collection<T>} collection
 * @returns {Promise<Map<string, T>>}
 */
async function loadCollection(collection) {
  let files;
  try {
    files = (await fs.readdir(collection.directory, { withFileTypes: true }))
      .filter(file => file.isFile() && file.name.endsWith('.md'))
      .map(file => file.name).sort();
  } catch (error) {
    throw new ContentValidationError(collection.directory, 'items', errorMessage(error), error);
  }
  if (files.length === 0) {
    throw new ContentValidationError(collection.directory, 'items', 'geen Markdown-bestanden gevonden');
  }

  const createEntry = await collection.prepare();
  /** @type {Map<string, T>} */
  const entries = new Map();
  /** @type {Map<string, string>} */
  const sources = new Map();

  for (const name of files) {
    const file = path.join(collection.directory, name);
    let source;
    try {
      source = (await fs.readFile(file, 'utf8')).replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
    } catch (error) {
      throw new ContentValidationError(file, 'file', errorMessage(error), error);
    }
    // Accept YAML fences only, not gray-matter's executable frontmatter languages.
    if (!source.startsWith('---\n') || !/^---(?:\n|$)/m.test(source.slice(4))) {
      throw new ContentValidationError(file, 'frontmatter', 'verwacht YAML tussen twee regels met ---');
    }
    let parsed;
    try {
      parsed = matter(source);
    } catch (error) {
      throw new ContentValidationError(file, 'frontmatter', errorMessage(error), error);
    }
    let html;
    try {
      html = await marked.parse(parsed.content);
    } catch (error) {
      throw new ContentValidationError(file, 'body', errorMessage(error), error);
    }
    const entry = await createEntry({ file, metadata: parsed.data, body: parsed.content, html });
    if (typeof entry.id !== 'string' || !entry.id.trim()) {
      throw new ContentValidationError(file, 'id', 'verwacht een niet-leeg string-ID na validatie');
    }
    if (sources.has(entry.id)) {
      throw new ContentValidationError(file, 'id', `ID ${entry.id} komt al voor in ${sources.get(entry.id)}`);
    }
    entries.set(entry.id, entry);
    sources.set(entry.id, file);
  }
  return entries;
}

/**
 * @template {Record<string, { id: string }>} T
 * @param {{ [K in keyof T]: Collection<T[K]> }} collections
 * @returns {Promise<{ [K in keyof T]: Map<string, T[K]> }>}
 */
export async function loadContent(collections) {
  const entries = await Promise.all(Object.entries(collections)
    .map(async ([name, collection]) => [name, await loadCollection(collection)]));
  // Object.fromEntries loses the keys retained from the typed collection definitions.
  return /** @type {{ [K in keyof T]: Map<string, T[K]> }} */ (Object.fromEntries(entries));
}
