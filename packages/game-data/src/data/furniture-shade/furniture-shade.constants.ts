/* @layer shared-game-data @kind constants */
import type { FurnitureShadeFile } from './furniture-shade.type';

const FURNITURE_SHADE_FILES = import.meta.glob<FurnitureShadeFile>('../../../data/furniture-shade.json', { eager: true, import: 'default' });
const HASH_BASE = 36;
const ROW = /[0-9a-f]{2}/g;
const HEX = 16;

export { FURNITURE_SHADE_FILES, HASH_BASE, HEX, ROW };
