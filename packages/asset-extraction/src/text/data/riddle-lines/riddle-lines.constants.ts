/* @layer shared-asset-extraction @kind constants */
import { RIDDLE_TEXTS_NORTH } from './riddle-lines-north.constants';
import { RIDDLE_TEXTS_SOUTH } from './riddle-lines-south.constants';
import type { RiddleTexts } from './riddle-lines.type';

const RIDDLE_TEXTS: Readonly<Partial<Record<string, RiddleTexts>>> = { ...RIDDLE_TEXTS_NORTH, ...RIDDLE_TEXTS_SOUTH };

const CARTRIDGE_RIDDLE_LINES = 31;

export { CARTRIDGE_RIDDLE_LINES, RIDDLE_TEXTS };
