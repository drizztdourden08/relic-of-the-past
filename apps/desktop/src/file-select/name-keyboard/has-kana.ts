/* @layer renderer-hud @kind logic */
import type { FilesView } from '../file-select.type';
import { letterWords } from './letter-words';
import { KANA_MARK } from './name-keyboard.constants';

const hasKana = ({ grid, language }: FilesView): boolean => grid !== null && letterWords(grid, language).has(KANA_MARK);

export { hasKana };
