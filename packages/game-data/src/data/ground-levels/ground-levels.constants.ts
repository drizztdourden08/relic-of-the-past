/* @layer shared-game-data @kind constants */
import type { GroundLevelFile } from './ground-levels.type';

const GROUND_LEVEL_FILES = import.meta.glob<GroundLevelFile>('../../../data/ground-levels.json', { eager: true, import: 'default' });
const LEVEL_LETTERS = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LEVEL_RUN = /([a-zA-Z])(\d+)/g;

export { GROUND_LEVEL_FILES, LEVEL_LETTERS, LEVEL_RUN };
