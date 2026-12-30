/* @layer bridge-wasm @kind logic */
import type { ShadowPart } from '../../shadow-casting-types';
import type { AreaPixels } from '../area-tiles';
import type { FoundObject } from '../object-finding';
import type { ObjectTint, PartPlace } from './height-scene.type';
import { windowGaps } from './window-gaps';
import { TILE_PX } from '../area-tiles';
import { openGround } from './open-ground';
import { outlineHas } from './outline-has';

const inOval = (part: ShadowPart, x: number, y: number): boolean => {
  const across = (x + 0.5) / (part.width / 2) - 1, down = (y + 0.5) / (part.height / 2) - 1;
  return across * across + down * down <= 1;
};

const partPlace = (found: FoundObject, part: ShadowPart, area: AreaPixels, { ground, tint }: { ground: ReadonlySet<number>; tint: ObjectTint }): PartPlace => {
  const { object, isMirrored } = found;
  const width = object.cols * TILE_PX;
  const x = found.x + (isMirrored ? width - part.x - part.width : part.x);
  const y = found.y + part.y;
  const painted = part.outline === 'pixels' ? object.outline : null;
  const isPlain = part.outline === 'box' || painted !== null;
  const open = isPlain ? null : openGround(area, { x, y, width: part.width, height: part.height }, ground);

  const gaps = part.material === 'glow' ? windowGaps(area, { x, y, width: part.width, height: part.height }) : null;
  const isInside = (px: number, py: number): boolean => {
    if (gaps) return gaps[(py - y) * part.width + px - x] === 1;
    if (part.outline === 'oval') return inOval(part, px - x, py - y);
    return painted === null || outlineHas(painted, isMirrored ? width - 1 - (px - found.x) : px - found.x, py - found.y);
  };
  const covers = (px: number, py: number): boolean => {
    if (px < x || py < y || px >= x + part.width || py >= y + part.height || area.laid[py * area.width + px] === 1) return false;
    return open?.[(py - y) * part.width + px - x] !== 1 && isInside(px, py);
  };
  return { part, x, y, tint, covers };
};

export { partPlace };
