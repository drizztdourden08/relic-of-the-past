/* @layer bridge-wasm @kind constants */
import type { DungeonId } from '@rotp/game-data';
import type { SmallKeyDoor } from './dungeon-notices.type';

const SMALL_KEY_DOORS: Readonly<Partial<Record<DungeonId, readonly SmallKeyDoor[]>>> = {
  'dungeon-013': [
    { sides: [{ room: 0x3d, door: 1 }] },
    { sides: [{ room: 0x3d, door: 2 }, { room: 0x4d, door: 0 }] },
    { sides: [{ room: 0x5b, door: 0 }], bigKeySide: { room: 0x6b, door: 0 } },
    { sides: [{ room: 0x7b, door: 1 }, { room: 0x7c, door: 2 }] },
    { sides: [{ room: 0x7d, door: 2 }] },
    { sides: [{ room: 0x8b, door: 1 }] },
    { sides: [{ room: 0x8c, door: 2 }] },
    { sides: [{ room: 0x8d, door: 1 }] },
    { sides: [{ room: 0x9b, door: 0 }] },
  ],
  'dungeon-010': [
    { sides: [{ room: 0x0e, door: 0 }] },
    { sides: [{ room: 0x3e, door: 1 }, { room: 0x4e, door: 1 }] },
    { sides: [{ room: 0x4f, door: 0 }] },
    { sides: [{ room: 0x5e, door: 0 }, { room: 0x5f, door: 0 }] },
    { sides: [{ room: 0x7e, door: 0 }, { room: 0x8e, door: 0 }] },
    { sides: [{ room: 0x9e, door: 0 }] },
    { sides: [{ room: 0xbe, door: 1 }, { room: 0xbf, door: 0 }] },
  ],
  'dungeon-011': [
    { sides: [{ room: 0x93, door: 1 }] },
    { sides: [{ room: 0xa1, door: 0 }, { room: 0xb1, door: 1 }] },
    { sides: [{ room: 0xa2, door: 0 }], bigKeySide: { room: 0xb2, door: 0 } },
    { sides: [{ room: 0xb3, door: 0 }] },
    { sides: [{ room: 0xc1, door: 0 }] },
    { sides: [{ room: 0xc1, door: 1 }, { room: 0xc2, door: 1 }] },
    { sides: [{ room: 0xc2, door: 0 }, { room: 0xc3, door: 0 }] },
  ],
  'dungeon-006': [
    { sides: [{ room: 0x0a, door: 0 }] },
    { sides: [{ room: 0x0b, door: 2 }] },
    { sides: [{ room: 0x19, door: 1 }, { room: 0x1a, door: 1 }] },
    { sides: [{ room: 0x1a, door: 0 }] },
    { sides: [{ room: 0x1a, door: 3 }, { room: 0x2a, door: 1 }] },
    { sides: [{ room: 0x3a, door: 0 }, { room: 0x4a, door: 2 }] },
  ],
  'dungeon-008': [
    { sides: [{ room: 0x39, door: 1 }] },
    { sides: [{ room: 0x49, door: 2 }, { room: 0x59, door: 0 }] },
    { sides: [{ room: 0x56, door: 0 }] },
    { sides: [{ room: 0x57, door: 2 }, { room: 0x58, door: 1 }] },
    { sides: [{ room: 0x58, door: 2 }, { room: 0x68, door: 1 }] },
  ],
  'dungeon-007': [
    { sides: [{ room: 0x16, door: 1 }] },
    { sides: [{ room: 0x26, door: 0 }, { room: 0x36, door: 1 }] },
    { sides: [{ room: 0x28, door: 0 }] },
    { sides: [{ room: 0x35, door: 0 }, { room: 0x36, door: 2 }] },
    { sides: [{ room: 0x37, door: 2 }] },
    { sides: [{ room: 0x37, door: 3 }, { room: 0x38, door: 1 }] },
  ],
  'dungeon-009': [
    { sides: [{ room: 0x44, door: 1 }] },
    { sides: [{ room: 0xab, door: 0 }] },
    { sides: [{ room: 0xbc, door: 0 }] },
    { sides: [{ room: 0xbc, door: 1 }], bigKeySide: { room: 0xcc, door: 0 } },
  ],
  'dungeon-012': [
    { sides: [{ room: 0x04, door: 0 }] },
    { sides: [{ room: 0x13, door: 0 }, { room: 0x14, door: 1 }] },
    { sides: [{ room: 0x14, door: 0 }], bigKeySide: { room: 0x24, door: 0 } },
    { sides: [{ room: 0xb6, door: 0 }] },
    { sides: [{ room: 0xb6, door: 2 }, { room: 0xc6, door: 0 }] },
    { sides: [{ room: 0xb6, door: 3 }] },
    { sides: [{ room: 0xc4, door: 0 }, { room: 0xc5, door: 0 }] },
  ],
  'dungeon-001': [
    { sides: [{ room: 0x11, door: 2 }, { room: 0x21, door: 0 }] },
    { sides: [{ room: 0x22, door: 0 }, { room: 0x32, door: 0 }] },
    { sides: [{ room: 0x71, door: 0 }] },
    { sides: [{ room: 0x72, door: 0 }] },
  ],
  'dungeon-002': [
    { sides: [{ room: 0xb0, door: 2 }] },
    { sides: [{ room: 0xc0, door: 2 }] },
    { sides: [{ room: 0xd0, door: 0 }] },
    { sides: [{ room: 0xe0, door: 2 }] },
  ],
  'dungeon-004': [
    { sides: [{ room: 0x43, door: 1 }] },
    { sides: [{ room: 0x43, door: 2 }, { room: 0x53, door: 2 }] },
    { sides: [{ room: 0x63, door: 0 }] },
    { sides: [{ room: 0x85, door: 1 }] },
  ],
  'dungeon-003': [
    { sides: [{ room: 0x99, door: 0 }] },
    { sides: [{ room: 0x99, door: 1 }], bigKeySide: { room: 0xa9, door: 2 } },
    { sides: [{ room: 0xa8, door: 2 }], bigKeySide: { room: 0xb8, door: 0 } },
    { sides: [{ room: 0xb9, door: 0 }, { room: 0xba, door: 0 }] },
  ],
  'dungeon-005': [
    { sides: [{ room: 0x77, door: 0 }] },
  ],
};

export { SMALL_KEY_DOORS };
