/* @layer renderer-components @kind logic */
import { objectFromArea, snapRect } from '@app/light-editing';
import { useLightStageStore } from '@app/stores/light-stage-store';
import type { StageToolHands } from './stage-tool.type';

const objectHands: StageToolHands = {
  down: ({ at, model }) => ({ kind: 'draft', from: at, rect: snapRect(at, at, model.shot.pixels) }),
  move: ({ at, drag, model }) => (drag?.kind === 'draft' ? { ...drag, rect: snapRect(drag.from, at, model.shot.pixels) } : drag),
  up: ({ drag, model, change, names }) => {
    if (drag?.kind !== 'draft') return;
    const { project, shot } = model;
    const object = objectFromArea({ project, area: shot.pixels, rect: drag.rect }, names.object);
    change({ ...project, objects: [...project.objects, object] });
    const stage = useLightStageStore.getState();
    stage.select({ kind: 'object', object: object.id, place: `${object.id}@${String(drag.rect.x)},${String(drag.rect.y)}` });
    stage.setTool('select');
  },
};

export { objectHands };
