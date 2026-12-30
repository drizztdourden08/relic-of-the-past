/* @layer shared-game-data @kind constants */
import type { AddedLampFile } from './added-lamps.type';

const ADDED_LAMP_FILES = import.meta.glob<AddedLampFile>('../../../data/room-lamps.json', { eager: true, import: 'default' });
const TILE_PX = 8;

export { ADDED_LAMP_FILES, TILE_PX };
