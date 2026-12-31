/* @layer shared-game-data @kind constants */
import type { GroundLevelFile, GroundMoveFile, RoomGroundFile } from './ground-levels.type';

const GROUND_LEVEL_FILES = import.meta.glob<GroundLevelFile>('../../../data/ground-levels.json', { eager: true, import: 'default' });
const ROOM_GROUND_FILES = import.meta.glob<RoomGroundFile>('../../../data/room-ground-levels.json', { eager: true, import: 'default' });
const GROUND_MOVE_FILES = import.meta.glob<GroundMoveFile>('../../../data/ground-level-moves.json', { eager: true, import: 'default' });
const LEVEL_LETTERS = 'abcdefghijklmnopqrstuvwxyz';
const LEVEL_RUN = /([a-z]+)(\d+)/g;

export { GROUND_LEVEL_FILES, GROUND_MOVE_FILES, LEVEL_LETTERS, LEVEL_RUN, ROOM_GROUND_FILES };
