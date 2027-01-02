/* @layer packages @kind logic */
const GAME_MEMORY_BYTES = 0x20000;
const MOST_WRITES = 4096;
const WRITE_VALUE_SHIFT = 17;
const WRITE_PLACE = GAME_MEMORY_BYTES - 1;

const SLOT = { hook: 0, value: 1, about: 2, frame: 3, seed: 4, writes: 5, answered: 6, answer: 7, told: 8, moves: 9, firstWrite: 10 } as const;
const FIRST_MOVE = SLOT.firstWrite + MOST_WRITES;
const MOST_MOVES = 16;
const MOVE_WORDS = 4;
const EXCHANGE_WORDS = FIRST_MOVE + MOST_MOVES * MOVE_WORDS;

const MOVE = { give: 1, say: 2, spawn: 3, openDoor: 4, enter: 5, person: 6, item: 7 } as const;

const OWN_SWITCHES = { first: 0x648, last: 0x66f } as const;

export {
  EXCHANGE_WORDS, FIRST_MOVE, GAME_MEMORY_BYTES, MOST_MOVES, MOST_WRITES, MOVE, MOVE_WORDS, OWN_SWITCHES, SLOT, WRITE_PLACE, WRITE_VALUE_SHIFT,
};
