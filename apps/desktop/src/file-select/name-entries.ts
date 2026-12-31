/* @layer renderer-hud @kind logic */
import { letterOfWord } from '@rotp/game-core';
import { letterPage } from './letter-page';
import { nameBoxes } from './name-boxes';
import type { FilesView, NameLists } from './file-select.type';

const nameEntries = (view: FilesView): NameLists => {
  const { frame, grid, language } = view;
  const boxes = nameBoxes(view);
  if (!grid) return { letters: [], boxes, numbers: {} };
  const { cells, wide, tall, page, pages } = letterPage(grid, frame);
  return {
    boxes,
    letters: cells.map(({ kind, word, row, column, x, y, wide: letterWide, isHere }) => ({
      id: `letter-${row}-${column}`,
      numbers: {
        letter_x: x, letter_y: y, letter_wide: letterWide, letter_kind: kind, grid_row: row, grid_column: column, here: isHere ? 1 : 0,
      },
      texts: { name: kind === 0 ? letterOfWord(word, language) : '' },
    })),
    numbers: { letters_wide: wide, letters_tall: tall, letter_page: page, letter_pages: pages },
  };
};

export { nameEntries };
