/* @layer renderer-components @kind logic */
import { changePart, changeScreen, TILE } from '@app/light-editing';
import { dragPart } from './drag-part';
import { pickedPart } from './picked-part';
import type { StageDrag, StagePress } from './stage-tool.type';

const snapped = (value: number, isFree: boolean): number => (isFree ? Math.round(value) : Math.round(value / TILE) * TILE);

const moveDrag = ({ model, stage, at, isAdding, change }: StagePress, drag: StageDrag): void => {
  if (drag.kind === 'part') {
    const picked = pickedPart({ project: drag.start, objects: model.objects }, stage.selection, stage.part);
    if (!picked) return;
    const flip = picked.place?.isMirrored ? -1 : 1;
    const patch = dragPart(picked.part, drag.handle, { x: (at.x - drag.from.x) * flip, y: at.y - drag.from.y });
    change(changePart(drag.start, { object: picked.object.id, part: picked.part.id }, patch), 'drag');
  }
  if (drag.kind === 'placed') {
    const x = snapped(at.x - drag.from.x, isAdding), y = snapped(at.y - drag.from.y, isAdding);
    change(changeScreen(drag.start, model.shot.area, (screen) => ({
      ...screen, placed: screen.placed.map((spot) => (drag.ids.includes(spot.id) ? { ...spot, x: spot.x + x, y: spot.y + y } : spot)),
    })), 'drag');
  }
  if (drag.kind === 'lamp') {
    const x = Math.round(at.x - drag.from.x), y = Math.round(at.y - drag.from.y);
    change(changeScreen(drag.start, model.shot.area, (screen) => ({
      ...screen, lamps: screen.lamps.map((lamp) => (lamp.id === drag.id ? { ...lamp, x: lamp.x + x, y: lamp.y + y } : lamp)),
    })), 'drag');
  }
};

export { moveDrag };
