/* @layer packages @kind logic */
const PLACE = { module: 0x10, submodule: 0x11, indoors: 0x1b, area: 0x8a, room: 0xa0, ancilla: 0xc4a, ancillaItem: 0xc5e, ancillaMark: 0x28a, spriteState: 0xdd0, spriteType: 0xe20, file: 0xf000 } as const;

const MODULE = { indoors: 7, outdoors: 9 } as const;
const OUTDOORS_FROM = 0x10000;
const HIGH_BYTE = 8;

const FILE_BYTES = 0x4fe;
const HASH_START = 0x811c9dc5;
const HASH_PRIME = 0x01000193;

const SPRITES = 16;
const ANCILLAS = 10;
const ITEM_RECEIPT = 0x22;
const BORROWED_RECEIPT = 0x31;
const MARKED_FROM = 0x80;
const DYING: ReadonlySet<number> = new Set([6, 7]);
const THINGS_THAT_BREAK: ReadonlySet<number> = new Set([0x0b, 0x0c, 0x1b, 0x4a, 0xe8, 0xec]);

export { ANCILLAS, BORROWED_RECEIPT, DYING, FILE_BYTES, HASH_PRIME, HASH_START, HIGH_BYTE, ITEM_RECEIPT, MARKED_FROM, MODULE, OUTDOORS_FROM, PLACE, SPRITES, THINGS_THAT_BREAK };
