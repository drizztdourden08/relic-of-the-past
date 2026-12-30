/* @layer bridge-wasm @kind logic */
import type { AreaPixels } from '../area-tiles';
import type { FoundObject } from '../object-finding';
import { boxAround } from './box-around';
import { grownBox } from './grown-box';
import { isMeeting } from './is-meeting';
import { objectBox } from './object-box';
import { LARGEST_SHARE, ROOM_AROUND } from './scene-patch.constants';
import type { PatchPlan, TileBox } from './scene-patch.type';

const planPatch = (area: AreaPixels, changed: readonly number[], before: readonly FoundObject[], now: readonly FoundObject[]): PatchPlan | null => {
  const { cols, rows } = area, cells = changed.map((cell): TileBox => {
    const left = cell % cols, top = Math.floor(cell / cols);
    return { left, top, right: left + 1, bottom: top + 1 };
  });
  const keysBefore = new Set(before.map(({ key }) => key)), keysNow = new Set(now.map(({ key }) => key));
  const isTouched = (found: FoundObject): boolean => cells.some((cell) => isMeeting(cell, objectBox(found)));
  const touched = [...before.filter((found) => !keysNow.has(found.key) || isTouched(found)), ...now.filter((found) => !keysBefore.has(found.key) || isTouched(found))];
  const inner = grownBox(boxAround([...cells, ...touched.map(objectBox)]), ROOM_AROUND.changed, area), near = grownBox(inner, ROOM_AROUND.objects, area);
  const objects = now.filter((found) => isMeeting(near, objectBox(found)));
  const crop = grownBox(boxAround([near, ...objects.map(objectBox)]), ROOM_AROUND.crop, area);
  return (crop.right - crop.left) * (crop.bottom - crop.top) > cols * rows * LARGEST_SHARE ? null : { inner, crop, objects };
};

export { planPatch };
