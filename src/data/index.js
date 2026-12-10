// Loads every writer file and exposes the finished atlas to the pages.
import { buildAtlas } from './atlas.js';
export { ERAS, ERA, motif } from './eras.js';
export { LANGUAGES, LANGUAGE } from './languages.js';

const files = import.meta.glob('./writers/*.txt', { query: '?raw', import: 'default', eager: true });
const named = {};
for (const [path, text] of Object.entries(files)) named[path.split('/').pop().replace('.txt', '')] = text;

export const ATLAS = buildAtlas(named);
export const { writers, byId, byEra, byLang, alpha } = ATLAS;
