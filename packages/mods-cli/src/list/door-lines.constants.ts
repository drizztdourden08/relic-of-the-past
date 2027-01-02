/* @layer packages @kind constants */
const FIRST_DARK_AREA = 0x40;
const WORLD_THIRD = 4096 / 3;
const DOWN = ['north', '', 'south'] as const;
const ACROSS = ['west', '', 'east'] as const;
const MARK_WORDS: Readonly<Record<string, string>> = { dungeon: 'a dungeon', shop: 'a shop', passage: 'a way through to another door' };

export { ACROSS, DOWN, FIRST_DARK_AREA, MARK_WORDS, WORLD_THIRD };
