/* @layer renderer-app @kind constants */
import type { ArenaId, ArenaRoom } from './arena-names.type';

const WHOLE_ROOM = 0xf;

const LOWER_LEFT = 2;

const LOWER_RIGHT = 1;

const TOWER = 'dungeon-013';

const PALACE = 'dungeon-014';

const ARENA_ROOMS: Readonly<Record<ArenaId, ArenaRoom>> = {
  'eastern-palace': { room: 0xc8, quarters: WHOLE_ROOM, place: 'dungeon-003' },
  'desert-palace': { room: 0x33, quarters: WHOLE_ROOM, place: 'dungeon-004' },
  'tower-of-hera': { room: 0x07, quarters: WHOLE_ROOM, place: 'dungeon-005' },
  'palace-of-darkness': { room: 0x5a, quarters: WHOLE_ROOM, place: 'dungeon-006' },
  'swamp-palace': { room: 0x06, quarters: WHOLE_ROOM, place: 'dungeon-007' },
  'skull-woods': { room: 0x29, quarters: WHOLE_ROOM, place: 'dungeon-008' },
  'thieves-town': { room: 0xac, quarters: WHOLE_ROOM, place: 'dungeon-009' },
  'ice-palace': { room: 0xde, quarters: WHOLE_ROOM, place: 'dungeon-010' },
  'misery-mire': { room: 0x90, quarters: WHOLE_ROOM, place: 'dungeon-011' },
  'turtle-rock': { room: 0xa4, quarters: WHOLE_ROOM, place: 'dungeon-012' },
  'tower-first': { room: 0x1c, quarters: LOWER_RIGHT, place: TOWER, order: 1 },
  'tower-second': { room: 0x6c, quarters: LOWER_LEFT, place: TOWER, order: 2 },
  'tower-third': { room: 0x4d, quarters: WHOLE_ROOM, place: TOWER, order: 3 },
  'palace-arrghus': { room: 717, quarters: WHOLE_ROOM, place: PALACE, order: 1 },
  'palace-mothula': { room: 685, quarters: WHOLE_ROOM, place: PALACE, order: 2 },
  'palace-blind': { room: 748, quarters: WHOLE_ROOM, place: PALACE, order: 3 },
  'palace-helmasaur': { room: 617, quarters: WHOLE_ROOM, place: PALACE, order: 4 },
};

export { ARENA_ROOMS };
