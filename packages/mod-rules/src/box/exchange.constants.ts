/* @layer packages @kind logic */
const GAME_MEMORY_BYTES = 0x20000;
const MOST_WRITES = 4096;
const WRITE_VALUE_SHIFT = 17;
const WRITE_PLACE = GAME_MEMORY_BYTES - 1;

const SLOT = { hook: 0, value: 1, about: 2, frame: 3, seed: 4, writes: 5, answered: 6, answer: 7, told: 8, firstWrite: 9 } as const;
const EXCHANGE_WORDS = SLOT.firstWrite + MOST_WRITES;

const OWN_SWITCHES = { first: 0x648, last: 0x66f } as const;

export { EXCHANGE_WORDS, GAME_MEMORY_BYTES, MOST_WRITES, OWN_SWITCHES, SLOT, WRITE_PLACE, WRITE_VALUE_SHIFT };
