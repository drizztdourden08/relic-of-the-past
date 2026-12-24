/* @layer renderer-app @kind logic */
import { STOP_TEXTS } from './press-watch.constants';
import type { PressEnd } from './press-watch.type';

const cutText = ({ stop, ran }: PressEnd): string | null =>
  (stop ? `${STOP_TEXTS[stop]} after ${ran} frames, so the buttons were released and the rest was not played` : null);

export { cutText };
