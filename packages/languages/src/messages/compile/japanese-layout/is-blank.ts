/* @layer shared-game @kind logic */
import { BLANKS } from './is-blank.constants';
import { TILE_MASK } from './japanese-layout.constants';

const isBlank = (word: number | undefined): boolean => word === undefined || BLANKS.has(word & TILE_MASK);

export { isBlank };
