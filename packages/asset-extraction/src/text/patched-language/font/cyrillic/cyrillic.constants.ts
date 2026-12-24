/* @layer shared-asset-extraction @kind constants */
const HASH_START = 0x811c9dc5;

const HASH_PRIME = 0x01000193;

const CYRILLIC_MIN_KNOWN = 16;

/** The number of a redrawn glyph in the font of the Chief-NET Russian patch, with the character it shows. */
const KNOWN_DRAWINGS: ReadonlyMap<number, string> = new Map([
  [0x3724732a, 'Б'], [0x5444e426, 'Г'], [0x5a9f94a8, 'Д'], [0x973d54db, 'Ж'], [0xf165ab79, 'И'], [0x6c861025, 'Й'],
  [0x559e474a, 'Л'], [0x8b4b79b3, 'М'], [0x9b21335e, 'П'], [0x964fcb60, 'У'], [0xe75b5e82, 'Ф'], [0x1771e480, 'Ц'],
  [0x984c74d8, 'ё'], [0x872749a7, 'Ш'], [0x6359e545, 'Щ'], [0xdca5ad53, 'Ъ'], [0x03127b71, 'Ы'], [0xbb5224dc, 'Ь'],
  [0xb71d2792, 'Э'], [0x17f2f5b4, 'Ю'], [0x8d0b8a6e, 'Я'], [0x7246a62d, 'в'], [0x523e5430, 'г'], [0xfd972460, 'д'],
  [0xbb2034d1, 'ж'], [0x4030334d, 'з'], [0x0c596f41, 'и'], [0x2240f1f3, 'й'], [0x50e8af62, 'к'], [0xbc14db34, 'л'],
  [0xd9049010, 'м'], [0x5ee46a10, 'н'], [0x6d3f8bd0, 'п'], [0x5cb73d40, 'т'], [0xd50590c9, 'ф'], [0x2ba230ae, 'ц'],
  [0x367f49aa, 'ч'], [0xaf5e19d5, 'ш'], [0x032fa657, 'щ'], [0xec533177, '4'], [0x7f3ebf47, '6'], [0x3fbdd8de, 'ю'],
  [0xdb2e13e0, 'я'], [0x514dcfd2, 'ь'], [0x87bb63fb, 'ы'], [0xefac419c, 'э'], [0xf3539986, 'ъ'], [0x9025f865, ':'],
]);

const LATIN_SHAPES = 'ABEHKMOPCTXaeopcyx';

const CYRILLIC_SHAPES = 'АВЕНКМОРСТХаеорсух';

const CYRILLIC_OF_LATIN: ReadonlyMap<string, string> = new Map(
  Array.from(LATIN_SHAPES, (letter, index) => [letter, CYRILLIC_SHAPES[index] ?? letter]),
);

export { CYRILLIC_MIN_KNOWN, CYRILLIC_OF_LATIN, HASH_PRIME, HASH_START, KNOWN_DRAWINGS };
