/* @layer renderer-components @kind logic */
import { changeMood } from './change-mood';
import type { StagePress } from './stage-tool.type';
import { sunDial } from './sun-dial';

const turnSun = ({ model, px, change }: StagePress, width: number): void => {
  const { mood, project } = model;
  if (!mood) return;
  const read = sunDial.read({ width }, px);
  change(changeMood(project, mood.id, (known) => ({ ...known, sun: { ...known.sun, ...read } })), 'sun');
};

export { turnSun };
