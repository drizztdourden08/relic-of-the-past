/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { AreaPixels } from '../area-tiles';
import { screenObjects } from '../height-scene';
import type { BuiltFrom } from '../height-scene';
import type { FoundObject } from '../object-finding';
import { objectBox } from './object-box';
import { SMALL_EDIT_CELLS } from './scene-patch.constants';
import type { PatchInput } from './scene-patch.type';

const isPastLand = ({ isCovered, x, y, object }: FoundObject, { width, height }: AreaPixels): boolean =>
  isCovered === true || x < 0 || y < 0 || x + object.cols * TILE_PX > width || y + object.rows * TILE_PX > height;

const footOf = ({ y, object }: FoundObject): number => y + object.rows * TILE_PX;

const patchedObjects = ({ isRimmed, objects }: Pick<BuiltFrom, 'isRimmed' | 'objects'>, { project, screen, area, changed }: Omit<PatchInput, 'scene'>): FoundObject[] | null => {
  const fresh = screenObjects(project, screen, area, isRimmed && changed.length <= SMALL_EDIT_CELLS ? changed : undefined);
  if (!isRimmed) return fresh;
  const cells = changed.map((cell) => ({ left: cell % area.cols, top: Math.floor(cell / area.cols) }));
  const isTouched = (found: FoundObject): boolean => {
    const box = objectBox(found);
    return cells.some(({ left, top }) => left >= box.left && left < box.right && top >= box.top && top < box.bottom);
  };
  if (cells.some(({ left, top }) => left === 0 || top === 0 || left === area.cols - 1 || top === area.rows - 1)) return null;
  if (objects.some((found) => isTouched(found) && isPastLand(found, area))) return null;
  return [...objects.filter((found) => !isTouched(found)), ...fresh.filter(isTouched)].sort((one, other) => footOf(one) - footOf(other));
};

export { patchedObjects };
