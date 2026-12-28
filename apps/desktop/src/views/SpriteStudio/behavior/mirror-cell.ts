/* @layer renderer-components @kind logic */
import { itemAt } from '@app/checked-access';
import { CELL } from './studio-art.constants';
import type { StudioArt } from './studio-art.type';

const mirrorCell = (art: StudioArt, cell: string): StudioArt => {
  const source = art.cells[cell];
  if (!source) return art;
  const flipped = source.map((_value, index) => itemAt(source, index - (index % CELL) + (CELL - 1 - (index % CELL))));
  return { ...art, cells: { ...art.cells, [cell]: flipped } };
};

export { mirrorCell };
