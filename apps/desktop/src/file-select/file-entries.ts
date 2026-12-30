/* @layer renderer-hud @kind logic */
import { nameOfWords } from '@rotp/game-core';
import type { FileSelectFrame } from '@rotp/game-core';
import type { HudMenuEntry } from '@rotp/hud';
import type { FilesPageId, FilesView } from './file-select.type';

const ASKING: ReadonlySet<FilesPageId> = new Set(['copy-question', 'erase-question']);

const lineOf = (page: FilesPageId, { source, lineFiles }: FileSelectFrame, k: number, isUsed: boolean): number => {
  if (page === 'files') return k;
  if (page === 'copy-from' || page === 'erase-from') return isUsed ? k : -1;
  return page === 'copy-to' && k !== source ? lineFiles.indexOf(k) : -1;
};

const chosenFile = (page: FilesPageId, { source, erased, named }: FileSelectFrame): number => {
  if (page === 'copy-to' || page === 'copy-question') return source;
  if (page === 'erase-question') return erased;
  return page === 'name' ? named : -1;
};

const fileEntries = ({ page, frame, pictures, language }: FilesView): HudMenuEntry[] => {
  const chosen = chosenFile(page, frame);
  return frame.files.map((file, k) => {
    const line = lineOf(page, frame, k, file.isUsed);
    return {
      id: `file-${k + 1}`,
      numbers: {
        file_number: k + 1,
        owned: file.isUsed ? 1 : 0,
        file_hearts: file.hearts,
        amount: file.deaths ?? 0,
        has_amount: file.deaths === null ? 0 : 1,
        file_line: line,
        active: line >= 0 ? 1 : 0,
        here: line >= 0 && line === frame.cursor && !ASKING.has(page) ? 1 : 0,
        chosen: k === chosen ? 1 : 0,
        target: page === 'copy-question' && k === frame.target ? 1 : 0,
      },
      texts: { name: file.isUsed ? nameOfWords(file.name, language) : '', picture: file.isUsed ? pictures.files[k] ?? '' : '' },
    };
  });
};

export { chosenFile, fileEntries };
