/* @layer bridge-wasm @kind logic */
import type { ShadowObject } from '../../shadow-casting-types';
import { TILE_PX } from '../area-tiles';
import type { AreaPixels } from '../area-tiles';
import type { FoundObject } from './object-finding.type';
import { fitsAt } from './fits-at';
import { objectCorners } from './object-corners';
import { tileIndex } from './tile-index';

const findObjects = (objects: readonly ShadowObject[], area: AreaPixels, changed?: readonly number[]): FoundObject[] => {
  const index = tileIndex(area);
  return objects.flatMap((object) => objectCorners(object, index, area.cols, changed)
    .filter(([col, row]) => fitsAt(object, area, col, row))
    .map(([col, row]) => {
      const x = col * TILE_PX, y = row * TILE_PX;
      return { key: `${object.id}@${String(x)},${String(y)}`, object, x, y, isMirrored: false };
    }));
};

export { findObjects };
