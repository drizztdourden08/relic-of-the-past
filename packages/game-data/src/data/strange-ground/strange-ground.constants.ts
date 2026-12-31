/* @layer shared-game-data @kind constants */
import type { StrangeGroundFile } from './strange-ground.type';

const STRANGE_GROUND_FILES = import.meta.glob<StrangeGroundFile>('../../../data/strange-ground.json', { eager: true, import: 'default' });
const HASH_BASE = 36;
const ROW = /[0-9a-f]{2}/g;
const HEX = 16;

export { HASH_BASE, HEX, ROW, STRANGE_GROUND_FILES };
