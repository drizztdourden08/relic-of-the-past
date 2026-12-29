/* @layer renderer-components @kind logic */
import { moveDrag } from './move-drag';
import { stageHands } from './stage-hands';
import type { StageDrag, StagePress } from './stage-tool.type';
import { turnSun } from './turn-sun';

const goOnDrag = (press: StagePress, drag: StageDrag, width: number): StageDrag => {
  const { stage, px } = press;
  if (drag.kind === 'pan') {
    const { view } = stage;
    stage.setView({ ...view, left: view.left - (px.x - drag.last.x) / view.zoom, top: view.top - (px.y - drag.last.y) / view.zoom });
    return { kind: 'pan', last: px };
  }
  if (drag.kind === 'draft' || drag.kind === 'paint') return stageHands[stage.tool].move?.(press) ?? drag;
  if (drag.kind === 'sun') turnSun(press, width);
  else moveDrag(press, drag);
  return drag;
};

export { goOnDrag };
