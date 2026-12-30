/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { outlineHas } from '../../shadow-casting/height-scene';
import type { FoundObject } from '../../shadow-casting/object-finding';
import { classOfObject } from './class-of-object';
import { placeDice } from './place-dice';
import { DICE_TURNS, FULL, GRASS_ENTRIES, LAND_CLASS, MARK_CHANNELS, SUNNY } from './season-land.constants';
import type { LandDraft } from './season-land.type';

const isLeafAt = ({ object: { cols, outline, parts }, isMirrored }: FoundObject, across: number, down: number): boolean => {
  const col = isMirrored ? cols * TILE_PX - 1 - across : across;
  if (outline && !outlineHas(outline, col, down)) return false;
  return parts.some(({ material, x, y, width, height }) => material === 'leaves' && col >= x && col < x + width && down >= y && down < y + height);
};

const sunnyAt = (across: number, down: number, { width, height }: { width: number; height: number }): number =>
  Math.min(FULL, Math.max(0, SUNNY.middle + ((across - width / 2) / width - (down - height * SUNNY.down) / height) * SUNNY.reach));

const cellAt = ({ width, height }: LandDraft, x: number, y: number): number => (x < 0 || y < 0 || x >= width || y >= height ? -1 : y * width + x);

const layObject = (draft: LandDraft, found: FoundObject): void => {
  const { home, marks, entries } = draft, { object, x, y } = found, sort = classOfObject(object), isHedge = sort === LAND_CLASS.hedge;
  const size = { width: object.cols * TILE_PX, height: object.rows * TILE_PX };
  const [first, second] = [DICE_TURNS.first, DICE_TURNS.second].map((turn) => Math.floor(placeDice(x + home[0], y + home[1], turn) * FULL));
  for (let at = 0; at < size.width * size.height; at += 1) {
    const across = at % size.width, down = Math.floor(at / size.width), cell = cellAt(draft, x + across, y + down);
    if (cell < 0 || (!isHedge && (GRASS_ENTRIES.has(entries[cell] ?? 0) || !isLeafAt(found, across, down)))) continue;
    marks.set([sort, first ?? 0, second ?? 0, sunnyAt(across, down, size)], cell * MARK_CHANNELS);
  }
};

export { layObject };
