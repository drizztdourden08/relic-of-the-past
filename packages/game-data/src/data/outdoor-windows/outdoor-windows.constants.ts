/* @layer shared-game-data @kind constants */
import type { OutdoorWindowFile } from './outdoor-windows.type';

const OUTDOOR_WINDOW_FILES = import.meta.glob<OutdoorWindowFile>('../../../data/outdoor-windows.json', { eager: true, import: 'default' });
const MIRRORED = 1;
const FLIPPED = 2;

export { FLIPPED, MIRRORED, OUTDOOR_WINDOW_FILES };
