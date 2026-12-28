/* @layer renderer-components @kind logic */
import type { PlayHudMode } from './controls.type';

const playHudMode = (value: unknown): PlayHudMode => {
  if (Array.isArray(value)) return 'chosen';
  return value === 'hide' ? 'hide' : 'keep';
};

export { playHudMode };
