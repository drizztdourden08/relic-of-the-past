/* @layer shared-game-data @kind constants */
import type { BorderFitFile, BorderStretch } from './border-fits.type';

const BORDER_FIT_FILES = import.meta.glob<BorderFitFile>('../../../data/border-fits.json', { eager: true, import: 'default' });
const DARK_WORLD_BIT = 0x40;
const MEETS_BY_HEIGHT: Readonly<Record<string, readonly BorderStretch[]>> = {
  '3-19': [], '3-20': [], '5-15': [], '5-21': [], '5-22': [], '67-83': [], '67-84': [], '69-71': [[0, 39]], '69-79': [], '69-85': [], '69-86': [], '71-79': [],
};

export { BORDER_FIT_FILES, DARK_WORLD_BIT, MEETS_BY_HEIGHT };
