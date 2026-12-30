/* @layer shared-game @kind constants */
import type { DungeonDoor } from './entrances.type';

const DUNGEON_DOORS: readonly DungeonDoor[] = [
  { id: 'eastern', kind: 'dungeon', world: 'light', dungeonId: 'dungeon-003', way: 'Eastern Palace', back: 'Eastern Palace Exit', spot: 7, entrance: 0x08, room: 0xc9, area: 0x1e },
  { id: 'desert-south', kind: 'dungeon', world: 'light', dungeonId: 'dungeon-004', way: 'Desert Palace Entrance (South)', back: 'Desert Palace Exit (South)', spot: 8, entrance: 0x09, room: 0x84, area: 0x30 },
  { id: 'desert-west', kind: 'dungeon', world: 'light', dungeonId: 'dungeon-004', way: 'Desert Palace Entrance (West)', back: 'Desert Palace Exit (West)', spot: 10, entrance: 0x0b, room: 0x83, area: 0x30 },
  { id: 'desert-east', kind: 'dungeon', world: 'light', dungeonId: 'dungeon-004', way: 'Desert Palace Entrance (East)', back: 'Desert Palace Exit (East)', spot: 9, entrance: 0x0a, room: 0x85, area: 0x30 },
  { id: 'desert-north', kind: 'dungeon', world: 'light', dungeonId: 'dungeon-004', way: 'Desert Palace Entrance (North)', back: 'Desert Palace Exit (North)', spot: 11, entrance: 0x0c, room: 0x63, area: 0x30 },
  { id: 'hera', kind: 'dungeon', world: 'light', dungeonId: 'dungeon-005', way: 'Tower of Hera', back: 'Tower of Hera Exit', spot: 50, entrance: 0x33, room: 0x77, area: 0x03 },
  { id: 'castle-tower', kind: 'dungeon', world: 'light', dungeonId: 'dungeon-002', way: 'Agahnims Tower', back: 'Agahnims Tower Exit', spot: 35, entrance: 0x24, room: 0xe0, area: 0x1b },
  { id: 'dark-palace', kind: 'dungeon', world: 'dark', dungeonId: 'dungeon-006', way: 'Palace of Darkness', back: 'Palace of Darkness Exit', spot: 37, entrance: 0x26, room: 0x4a, area: 0x5e },
  { id: 'swamp', kind: 'dungeon', world: 'dark', dungeonId: 'dungeon-007', way: 'Swamp Palace', back: 'Swamp Palace Exit', spot: 36, entrance: 0x25, room: 0x28, area: 0x7b },
  { id: 'skull-front', kind: 'dungeon', world: 'dark', dungeonId: 'dungeon-008', way: 'Skull Woods First Section Door', back: 'Skull Woods First Section Exit', spot: 41, entrance: 0x2a, room: 0x58, area: 0x40 },
  { id: 'skull-middle-east', kind: 'dungeon', world: 'dark', dungeonId: 'dungeon-008', way: 'Skull Woods Second Section Door (East)', back: 'Skull Woods Second Section Exit (East)', spot: 40, entrance: 0x29, room: 0x57, area: 0x40 },
  { id: 'skull-middle-west', kind: 'dungeon', world: 'dark', dungeonId: 'dungeon-008', way: 'Skull Woods Second Section Door (West)', back: 'Skull Woods Second Section Exit (West)', spot: 39, entrance: 0x28, room: 0x56, area: 0x40 },
  { id: 'skull-back', kind: 'dungeon', world: 'dark', dungeonId: 'dungeon-008', way: 'Skull Woods Final Section', back: 'Skull Woods Final Section Exit', spot: 42, entrance: 0x2b, room: 0x59, area: 0x40 },
  { id: 'thieves', kind: 'dungeon', world: 'dark', dungeonId: 'dungeon-009', way: 'Thieves Town', back: 'Thieves Town Exit', spot: 51, entrance: 0x34, room: 0xdb, area: 0x58 },
  { id: 'ice', kind: 'dungeon', world: 'dark', dungeonId: 'dungeon-010', way: 'Ice Palace', back: 'Ice Palace Exit', spot: 44, entrance: 0x2d, room: 0x0e, area: 0x75 },
  { id: 'mire', kind: 'dungeon', world: 'dark', dungeonId: 'dungeon-011', way: 'Misery Mire', back: 'Misery Mire Exit', spot: 38, entrance: 0x27, room: 0x98, area: 0x70 },
  { id: 'turtle-front', kind: 'dungeon', world: 'dark', dungeonId: 'dungeon-012', way: 'Turtle Rock', back: 'Turtle Rock Exit (Front)', spot: 52, entrance: 0x35, room: 0xd6, area: 0x47 },
  { id: 'castle-south', kind: 'dungeon', world: 'light', dungeonId: 'dungeon-001', way: 'Hyrule Castle Entrance (South)', back: 'Hyrule Castle Exit (South)', spot: 3, entrance: 0x04, room: 0x61, area: 0x1b },
  { id: 'castle-west', kind: 'dungeon', world: 'light', dungeonId: 'dungeon-001', way: 'Hyrule Castle Entrance (West)', back: 'Hyrule Castle Exit (West)', spot: 2, entrance: 0x03, room: 0x60, area: 0x1b },
  { id: 'castle-east', kind: 'dungeon', world: 'light', dungeonId: 'dungeon-001', way: 'Hyrule Castle Entrance (East)', back: 'Hyrule Castle Exit (East)', spot: 4, entrance: 0x05, room: 0x62, area: 0x1b },
  { id: 'sanctuary', kind: 'dungeon', world: 'light', dungeonId: 'dungeon-001', way: 'Sanctuary', back: 'Sanctuary Exit', spot: 1, entrance: 0x02, room: 0x12, area: 0x13 },
  { id: 'tower', kind: 'dungeon', world: 'dark', dungeonId: 'dungeon-013', way: 'Ganons Tower', back: 'Ganons Tower Exit', spot: 54, entrance: 0x37, room: 0x0c, area: 0x43 },
];

export { DUNGEON_DOORS };
