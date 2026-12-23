/* @layer shared-storage @kind constants */
const SPRITE_KEYS: ReadonlySet<string> = new Set(['file', 'icon']);

const IMAGE_KEY = 'image';

const GLYPH_PACK_KEYS: ReadonlySet<string> = new Set(['pack', 'glyphPack']);

const DATA_MARK_RE = /^\{[A-Za-z][A-Za-z0-9.]*\}$/;

const IMAGE_PATH_RE = /^(?!.*\.\.)[A-Za-z0-9_-][A-Za-z0-9_./ -]*$/;

const UNSAFE_TEXT_RE = /(?:url|image-set|image|src|cross-fade|expression)\(|@import|javascript:|:\/\/|\\/i;

const MAX_LAYOUT_DEPTH = 100;

export { DATA_MARK_RE, GLYPH_PACK_KEYS, IMAGE_KEY, IMAGE_PATH_RE, MAX_LAYOUT_DEPTH, SPRITE_KEYS, UNSAFE_TEXT_RE };
