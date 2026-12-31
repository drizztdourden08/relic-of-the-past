/* @layer shared-game-data @kind constants */
import type { BorderFitFile } from './border-fits.type';

const BORDER_FIT_FILES = import.meta.glob<BorderFitFile>('../../../data/border-fits.json', { eager: true, import: 'default' });
const DARK_WORLD_BIT = 0x40;

export { BORDER_FIT_FILES, DARK_WORLD_BIT };
