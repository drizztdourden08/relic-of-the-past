/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { outlineHas } from '../../shadow-casting/height-scene';
import type { FoundObject } from '../../shadow-casting/object-finding';
import type { ShadowObject } from '../../shadow-casting-types';
import { classOfObject } from './class-of-object';
import { placeDice } from './place-dice';
import { DICE_TURNS, FULL, LAND_CLASS, MARK_CHANNELS, SUNNY } from './season-land.constants';
import type { LandDraft } from './season-land.type';

const isLeafAt = ({ outline, parts }: ShadowObject, across: number, down: number): boolean =>
  (!outline || outlineHas(outline, across, down))
  && parts.some(({ material, x, y, width, height }) => material === 'leaves' && across >= x && across < x + width && down >= y && down < y + height);

const sunnyAt = (across: number, down: number, { width, height }: { width: number; height: number }): number =>
  Math.min(FULL, Math.max(0, SUNNY.middle + ((across - width / 2) / width - (down - height * SUNNY.down) / height) * SUNNY.reach));

const layObject = ({ home, width, height, marks }: LandDraft, { object, x, y }: FoundObject): void => {
  const size = { width: object.cols * TILE_PX, height: object.rows * TILE_PX }, sort = classOfObject(object), isHedge = sort === LAND_CLASS.hedge;
  const [first, second] = [DICE_TURNS.first, DICE_TURNS.second].map((turn) => Math.floor(placeDice(x + home[0], y + home[1], turn) * FULL));
  for (let cell = 0; cell < size.width * size.height; cell += 1) {
    const across = cell % size.width, down = Math.floor(cell / size.width), left = x + across, top = y + down;
    if (left < 0 || top < 0 || left >= width || top >= height || (!isHedge && !isLeafAt(object, across, down))) continue;
    marks.set([sort, first ?? 0, second ?? 0, sunnyAt(across, down, size)], (top * width + left) * MARK_CHANNELS);
  }
};

export { layObject };
