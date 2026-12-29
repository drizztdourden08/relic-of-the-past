/* @layer renderer-components @kind logic */
import { stageHands } from './stage-hands';
import type { StageDrag, StagePress } from './stage-tool.type';
import { sunDial } from './sun-dial';
import { turnSun } from './turn-sun';

const startDrag = (press: StagePress, button: number, width: number): StageDrag | null => {
  const { stage, px } = press;
  if (button !== 0) return { kind: 'pan', last: px };
  if (stage.picture !== 'light' || !sunDial.holds({ width }, px)) return stageHands[stage.tool].down(press);
  turnSun(press, width);
  return { kind: 'sun' };
};

export { startDrag };
