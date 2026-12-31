/* @layer bridge-wasm @kind logic */
import type { FoundObject } from '../../../shadow-casting/object-finding';
import { NEIGHBOURS, SOIL } from '../snow-land.constants';
import type { SnowDraft } from '../snow-land.type';
import { valueAt } from '../value-at';
import { cellInside } from './cell-inside';
import { FREE_LINE, FREE_PARTS } from './snow-things.constants';
import type { FreePart, ThingWork } from './snow-things.type';

const partCells = (draft: SnowDraft, found: FoundObject, { x, y, width, height, inks }: FreePart): number[] => {
  const cellAt = (across: number, down: number): number => (across < 0 || down < 0 || across >= width || down >= height ? -1 : cellInside(draft, found.x + x + across, found.y + y + down));
  const isInk = (across: number, down: number): boolean => {
    const cell = cellAt(across, down);
    return cell >= 0 && inks.has(valueAt(draft.entries, cell));
  };
  const cells: number[] = [];
  for (let at = 0; at < width * height; at += 1) {
    const across = at % width, down = Math.floor(at / width), cell = cellAt(across, down);
    const isLine = cell >= 0 && draft.entries[cell] === FREE_LINE && NEIGHBOURS.some(([besideX, besideY]) => isInk(across + besideX, down + besideY));
    if (isLine || isInk(across, down)) cells.push(cell);
  }
  return cells;
};

const standFree = ({ draft }: ThingWork, found: FoundObject): void => {
  for (const part of FREE_PARTS.get(found.object.id) ?? []) for (const cell of partCells(draft, found, part)) draft.soils[cell] = SOIL.free;
};

export { standFree };
