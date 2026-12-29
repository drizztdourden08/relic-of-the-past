/* @layer bridge-wasm @kind logic */
import type { ShadowPart } from '../../shadow-casting-types';
import type { AreaPixels } from '../area-tiles';
import type { FoundObject } from '../object-finding';
import type { PartPlace } from './height-scene.type';
import { TILE_PX } from '../area-tiles';
import { openGround } from './open-ground';
import { outlineHas } from './outline-has';

const inOval = (part: ShadowPart, x: number, y: number): boolean => {
  const across = (x + 0.5) / (part.width / 2) - 1, down = (y + 0.5) / (part.height / 2) - 1;
  return across * across + down * down <= 1;
};

const partPlace = (found: FoundObject, part: ShadowPart, area: AreaPixels, ground: ReadonlySet<number>): PartPlace => {
  const { object, isMirrored } = found;
  const width = object.cols * TILE_PX;
  const x = found.x + (isMirrored ? width - part.x - part.width : part.x);
  const y = found.y + part.y;
  const isPainted = part.outline === 'pixels' && object.outline !== null;
  const open = part.outline === 'box' || isPainted ? null : openGround(area, { x, y, width: part.width, height: part.height }, ground);
  const covers = (px: number, py: number): boolean => {
    if (px < x || py < y || px >= x + part.width || py >= y + part.height) return false;
    if (open?.[(py - y) * part.width + px - x] === 1) return false;
    if (part.outline === 'oval') return inOval(part, px - x, py - y);
    if (!isPainted || !object.outline) return true;
    const column = isMirrored ? width - 1 - (px - found.x) : px - found.x;
    return outlineHas(object.outline, column, py - found.y);
  };
  return { part, x, y, covers };
};

export { partPlace };
