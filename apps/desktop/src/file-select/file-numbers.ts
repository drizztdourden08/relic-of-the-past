/* @layer renderer-hud @kind logic */
import type { FileSelectFrame, SaveFileView } from '@rotp/game-core';
import { chosenFile } from './chosen-file';
import { ASKING } from './file-numbers.constants';
import type { FilesPageId } from './file-select.type';

const flag = (is: boolean): number => (is ? 1 : 0);

const lineOf = (page: FilesPageId, { source, lineFiles }: FileSelectFrame, k: number, isUsed: boolean): number => {
  if (page === 'files') return k;
  if (page === 'copy-from' || page === 'erase-from') return isUsed ? k : -1;
  return page === 'copy-to' && k !== source ? lineFiles.indexOf(k) : -1;
};

const fileNumbers = (page: FilesPageId, frame: FileSelectFrame, file: SaveFileView, k: number): Record<string, number> => {
  const line = lineOf(page, frame, k, file.isUsed);
  return {
    file_number: k + 1,
    owned: flag(file.isUsed),
    file_hearts: file.hearts,
    amount: file.deaths ?? 0,
    has_amount: flag(file.deaths !== null),
    file_line: line,
    active: flag(line >= 0),
    here: flag(line >= 0 && line === frame.cursor && !ASKING.has(page)),
    chosen: flag(k === chosenFile(page, frame)),
    target: flag(page === 'copy-question' && k === frame.target),
  };
};

export { fileNumbers };
