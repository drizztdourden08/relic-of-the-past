/* @layer renderer-components @kind logic */
import { changeScreen, placeObject, TILE } from '@app/light-editing';
import { HANDLE_PX } from '../LightStudio.constants';
import { objectAt } from './object-at';
import { partHandles } from './part-handles';
import { partRect } from './part-rect';
import { pickedPart } from './picked-part';
import { lampHands } from './lamp-hands';
import { lampPlaces } from './lamp-places';
import type { StageDrag, StageHit, StagePress, StageToolHands } from './stage-tool.type';

const placeHere = ({ model, stage, at, isAdding, change }: StagePress, objectId: string): null => {
  const { project, shot } = model;
  const spot = { object: objectId, x: Math.floor(at.x / TILE) * TILE, y: Math.floor(at.y / TILE) * TILE, isMirrored: false };
  const placed: { id: string } = { id: '' };
  change(changeScreen(project, shot.area, (screen) => {
    const next = placeObject(screen, spot);
    placed.id = next.id;
    return next.screen;
  }));
  if (isAdding) return null;
  stage.select({ kind: 'placed', ids: [placed.id] });
  return null;
};

const grabHandle = ({ model, stage, at }: StagePress): StageDrag | null => {
  const picked = pickedPart(model, stage.selection, stage.part);
  if (!picked?.place) return null;
  const handle = partHandles(partRect(picked.place, picked.part), picked.part)
    .find(({ x, y }) => Math.hypot(x - at.x, y - at.y) * stage.view.zoom <= HANDLE_PX);
  return handle ? { kind: 'part', handle: handle.id, from: at, start: model.project } : null;
};

const grabPlaced = ({ model, stage, at, isAdding }: StagePress, { found, part }: StageHit): StageDrag => {
  const known = stage.selection?.kind === 'placed' ? stage.selection.ids : [];
  const others = isAdding ? known : [];
  const ids = known.includes(found.key) ? known : [...others, found.key];
  stage.select({ kind: 'placed', ids }, part.id);
  return { kind: 'placed', from: at, start: model.project, ids };
};

const grabFound = ({ model, stage, at }: StagePress, { found, part }: StageHit): StageDrag | null => {
  const { selection } = stage;
  const isPicked = selection?.kind === 'object' && selection.place === found.key && stage.part === part.id;
  stage.select({ kind: 'object', object: found.object.id, place: found.key }, part.id);
  return isPicked ? { kind: 'part', handle: 'move', from: at, start: model.project } : null;
};

const grabObject = (press: StagePress): StageDrag | null => {
  const { model, stage, at, isAdding } = press;
  const hit = objectAt(model.objects, at);
  if (hit) {
    const placed = model.project.screens[model.shot.area]?.placed ?? [];
    return placed.some(({ id }) => id === hit.found.key) ? grabPlaced(press, hit) : grabFound(press, hit);
  }
  if (!isAdding) stage.select(null);
  return null;
};

const isOverLamp = ({ model, stage, at }: StagePress): boolean => lampPlaces(model).some((lamp) => lamp.owner === null
  && Math.hypot(lamp.x - at.x, lamp.y - lamp.height - at.y) * stage.view.zoom <= HANDLE_PX);

const selectHands: StageToolHands = {
  down: (press) => {
    if (press.stage.placing) return placeHere(press, press.stage.placing);
    if (isOverLamp(press)) return lampHands.down(press);
    return grabHandle(press) ?? grabObject(press);
  },
};

export { selectHands };
