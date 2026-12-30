/* @layer shared-game @kind constants */
import type { EntranceDoor } from './entrances.type';

const ENTRANCE_DOORS: readonly EntranceDoor[] = [
  { id: 'eastern', world: 'light', dungeonId: 'dungeon-003', way: 'Eastern Palace', back: 'Eastern Palace Exit', entrance: 0x08, room: 0xc9, area: 0x1e },
  { id: 'hera', world: 'light', dungeonId: 'dungeon-005', way: 'Tower of Hera', back: 'Tower of Hera Exit', entrance: 0x33, room: 0x77, area: 0x03 },
  { id: 'castle-tower', world: 'light', dungeonId: 'dungeon-002', way: 'Agahnims Tower', back: 'Agahnims Tower Exit', entrance: 0x24, room: 0xe0, area: 0x1b },
  { id: 'dark-palace', world: 'dark', dungeonId: 'dungeon-006', way: 'Palace of Darkness', back: 'Palace of Darkness Exit', entrance: 0x26, room: 0x4a, area: 0x5e },
  { id: 'swamp', world: 'dark', dungeonId: 'dungeon-007', way: 'Swamp Palace', back: 'Swamp Palace Exit', entrance: 0x25, room: 0x28, area: 0x7b },
  { id: 'skull-back', world: 'dark', dungeonId: 'dungeon-008', way: 'Skull Woods Final Section', back: 'Skull Woods Final Section Exit', entrance: 0x2b, room: 0x59, area: 0x40 },
  { id: 'thieves', world: 'dark', dungeonId: 'dungeon-009', way: 'Thieves Town', back: 'Thieves Town Exit', entrance: 0x34, room: 0xdb, area: 0x58 },
  { id: 'ice', world: 'dark', dungeonId: 'dungeon-010', way: 'Ice Palace', back: 'Ice Palace Exit', entrance: 0x2d, room: 0x0e, area: 0x75 },
  { id: 'mire', world: 'dark', dungeonId: 'dungeon-011', way: 'Misery Mire', back: 'Misery Mire Exit', entrance: 0x27, room: 0x98, area: 0x70 },
];

export { ENTRANCE_DOORS };
