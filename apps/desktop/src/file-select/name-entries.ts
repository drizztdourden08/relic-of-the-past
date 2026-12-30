/* @layer renderer-hud @kind logic */
import { letterOfWord } from '@rotp/game-core';
import { letterPage } from './letter-page';
import type { FilesView, NameLists } from './file-select.type';

const nameEntries = ({ frame, grid, language }: FilesView): NameLists => {
  const letterOf = (word: number): string => letterOfWord(word, language);
  const words = frame.files[frame.named]?.name ?? [];
  const boxes = words.map((word, index) => ({
    id: `box-${index + 1}`, numbers: { here: index === frame.box ? 1 : 0 }, texts: { name: letterOf(word).trim() },
  }));
  if (!grid) return { letters: [], boxes, numbers: {} };
  const { cells, wide, tall, page, pages } = letterPage(grid, frame);
  return {
    boxes,
    letters: cells.map(({ kind, word, row, column, x, y, wide: letterWide, isHere }) => ({
      id: `letter-${row}-${column}`,
      numbers: {
        letter_x: x, letter_y: y, letter_wide: letterWide, letter_kind: kind, grid_row: row, grid_column: column, here: isHere ? 1 : 0,
      },
      texts: { name: kind === 0 ? letterOf(word) : '' },
    })),
    numbers: { letters_wide: wide, letters_tall: tall, letter_page: page, letter_pages: pages },
  };
};

export { nameEntries };
