/* @layer shared-game-data @kind constants */
import type { GroundLevelFile, RoomGroundFile } from './ground-levels.type';

const GROUND_LEVEL_FILES = import.meta.glob<GroundLevelFile>('../../../data/ground-levels.json', { eager: true, import: 'default' });
const ROOM_GROUND_FILES = import.meta.glob<RoomGroundFile>('../../../data/room-ground-levels.json', { eager: true, import: 'default' });
const OPEN_GROUND: ReadonlySet<number> = new Set([0x00, 0x48]);
const SHARE_OPEN = 0.3;
const LEVEL_LETTERS = 'abcdefghijklmnopqrstuvwxyz';
const LEVEL_RUN = /([a-z]+)(\d+)/g;

export { GROUND_LEVEL_FILES, LEVEL_LETTERS, LEVEL_RUN, OPEN_GROUND, ROOM_GROUND_FILES, SHARE_OPEN };
