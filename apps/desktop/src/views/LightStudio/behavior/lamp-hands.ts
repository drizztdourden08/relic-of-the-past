/* @layer renderer-components @kind logic */
import { changeScreen, freeId, NEW_LAMP } from '@app/light-editing';
import { LAMP_PICK_PX } from '../LightStudio.constants';
import { lampPlaces } from './lamp-places';
import { useLightStageStore } from '@app/stores/light-stage-store';
import type { StageToolHands } from './stage-tool.type';

const lampHands: StageToolHands = {
  down: ({ at, model, stage, change }) => {
    const { project, shot } = model;
    const near = lampPlaces(model).find((lamp) => lamp.owner === null
      && Math.hypot(lamp.x - at.x, lamp.y - lamp.height - at.y) * stage.view.zoom <= LAMP_PICK_PX);
    if (near) {
      stage.select({ kind: 'lamp', id: near.id });
      return { kind: 'lamp', id: near.id, from: at, start: project };
    }
    const screen = project.screens[shot.area];
    const id = freeId('lamp', screen?.lamps ?? []);
    const lamp = { ...NEW_LAMP, id, x: Math.round(at.x), y: Math.round(at.y + NEW_LAMP.height) };
    change(changeScreen(project, shot.area, (known) => ({ ...known, lamps: [...known.lamps, lamp] })));
    useLightStageStore.getState().select({ kind: 'lamp', id });
    return null;
  },
};

export { lampHands };
