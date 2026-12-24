/* @layer renderer-app @kind logic */
import { cutText } from './cut-text';
import { CUT_SHORT, RESULT_STOPS } from './press-watch.constants';
import type { PressEnd } from './press-watch.type';

const itemMiss = (end: PressEnd): string | null => {
  if (!end.stop || (!CUT_SHORT.includes(end.stop) && end.phase === 'idle')) return null;
  return end.phase === 'press' && RESULT_STOPS.includes(end.stop) ? null : cutText(end);
};

export { itemMiss };
