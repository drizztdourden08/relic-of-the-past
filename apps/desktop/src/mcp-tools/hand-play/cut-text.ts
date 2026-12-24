/* @layer renderer-app @kind logic */
import { STOP_TEXTS } from './press-watch.constants';
import type { PressEnd } from './press-watch.type';
import { PLAY_ON_HINT } from './time-budget.constants';

const cutText = ({ stop, ran }: PressEnd): string | null => {
  if (!stop) return null;
  const goOn = stop === 'time-limit' ? `; ${PLAY_ON_HINT}` : '';
  return `${STOP_TEXTS[stop]} after ${ran} frames, so the buttons were released and the rest was not played${goOn}`;
};

export { cutText };
