/* @layer renderer-components @kind logic */
import { changeObject, outlineFromPixels, paintOutline } from '@app/light-editing';
import { pickedPart } from './picked-part';
import type { StageDrag, StagePress, StageToolHands } from './stage-tool.type';

const paint = ({ model, stage, at, change }: StagePress): StageDrag | null => {
  const { project, shot } = model;
  const picked = pickedPart(model, stage.selection, stage.part);
  if (!picked?.place) return null;
  const { place, object } = picked;
  const outline = object.outline ?? outlineFromPixels(object, place, shot.pixels, project.ground);
  const x = Math.floor(at.x) - place.x, y = Math.floor(at.y) - place.y, reach = stage.brush.size - 1;
  const pixels = Array.from({ length: (reach * 2 + 1) ** 2 }, (_, cell) => ({
    x: x - reach + (cell % (reach * 2 + 1)), y: y - reach + Math.floor(cell / (reach * 2 + 1)),
  }));
  change(changeObject(project, object.id, (known) => ({ ...known, outline: paintOutline(outline, pixels, stage.outlineInside) })), 'outline');
  return { kind: 'paint' };
};

const outlineHands: StageToolHands = { down: paint, move: paint };

export { outlineHands };
