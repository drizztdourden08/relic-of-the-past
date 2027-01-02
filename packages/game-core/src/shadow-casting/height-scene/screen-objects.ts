/* @layer bridge-wasm @kind logic */
import type { ScreenShadowData, ShadowCastingProject } from '../../shadow-casting-types';
import { TILE_PX } from '../area-tiles';
import type { AreaPixels } from '../area-tiles';
import { findObjects } from '../object-finding';
import type { FoundObject } from '../object-finding';

const footOf = ({ object, y }: FoundObject): number => y + object.rows * TILE_PX;

const screenObjects = (project: ShadowCastingProject, screen: ScreenShadowData, area: AreaPixels, changed?: readonly number[]): FoundObject[] => {
  const ignored = new Set(screen.ignored);
  const found = findObjects(project.objects, area, changed).filter(({ key }) => !ignored.has(key));
  const placed = screen.placed.flatMap(({ id, object: objectId, x, y, isMirrored }) => {
    const object = project.objects.find((known) => known.id === objectId);
    return object ? [{ key: id, object, x, y, isMirrored }] : [];
  });
  return [...found, ...placed].sort((a, b) => footOf(a) - footOf(b));
};

export { screenObjects };
