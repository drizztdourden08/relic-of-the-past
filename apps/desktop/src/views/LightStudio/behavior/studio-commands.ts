/* @layer renderer-components @kind logic */
import { changePart, changeScreen, placeObject, screenOf, TILE } from '@app/light-editing';
import { useLightStageStore } from '@app/stores/light-stage-store';
import { useLightStudioStore } from '@app/stores/light-studio-store';
import type { StudioModel } from './light-studio.type';
import { pickedPart } from './picked-part';

const now = (model: StudioModel) => {
  const stage = useLightStageStore.getState();
  const { project, change } = useLightStudioStore.getState();
  return { stage, change, project: project ?? model.project, area: model.shot.area };
};

const studioCommands = {
  remove: (model: StudioModel): void => {
    const { stage, change, project, area } = now(model);
    const { selection } = stage;
    if (!selection) return;
    stage.select(null);
    change(changeScreen(project, area, (screen) => {
      if (selection.kind === 'placed') return { ...screen, placed: screen.placed.filter(({ id }) => !selection.ids.includes(id)) };
      if (selection.kind === 'lamp') return { ...screen, lamps: screen.lamps.filter(({ id }) => id !== selection.id) };
      return { ...screen, ignored: [...screen.ignored, selection.place] };
    }));
  },

  copy: (model: StudioModel): void => {
    const { stage, change, project, area } = now(model);
    const place = pickedPart(model, stage.selection, stage.part)?.place;
    if (!place) return;
    const { screen, id } = placeObject(screenOf(project, area), {
      object: place.object.id, x: place.x + TILE * 2, y: place.y + TILE * 2, isMirrored: place.isMirrored,
    });
    change(changeScreen(project, area, () => screen));
    stage.select({ kind: 'placed', ids: [id] });
  },

  mirror: (model: StudioModel): void => {
    const { stage, change, project, area } = now(model);
    const { selection } = stage;
    if (selection?.kind !== 'placed') return;
    change(changeScreen(project, area, (screen) => ({
      ...screen, placed: screen.placed.map((spot) => (selection.ids.includes(spot.id) ? { ...spot, isMirrored: !spot.isMirrored } : spot)),
    })));
  },

  nudge: (model: StudioModel, step: readonly [number, number], size: number): void => {
    const { stage, change, project, area } = now(model);
    const { selection } = stage;
    const x = step[0] * size, y = step[1] * size;
    if (selection?.kind === 'placed') {
      change(changeScreen(project, area, (screen) => ({
        ...screen, placed: screen.placed.map((spot) => (selection.ids.includes(spot.id) ? { ...spot, x: spot.x + x, y: spot.y + y } : spot)),
      })), 'nudge');
    } else if (selection?.kind === 'lamp') {
      change(changeScreen(project, area, (screen) => ({
        ...screen, lamps: screen.lamps.map((lamp) => (lamp.id === selection.id ? { ...lamp, x: lamp.x + x, y: lamp.y + y } : lamp)),
      })), 'nudge');
    } else {
      const picked = pickedPart(model, selection, stage.part);
      if (picked) change(changePart(project, { object: picked.object.id, part: picked.part.id }, { x: picked.part.x + x, y: picked.part.y + y }), 'nudge');
    }
  },

  raise: (model: StudioModel, step: number): void => {
    const { stage, change, project } = now(model);
    if (stage.tool === 'ground') {
      stage.setBrush({ level: stage.brush.level + step });
      return;
    }
    const picked = pickedPart(model, stage.selection, stage.part);
    if (!picked) return;
    const front = Math.min(picked.part.height - 1, Math.max(0, picked.part.front + step));
    change(changePart(project, { object: picked.object.id, part: picked.part.id }, { front }), 'raise');
  },
};

export { studioCommands };
