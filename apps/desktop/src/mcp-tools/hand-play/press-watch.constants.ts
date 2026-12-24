/* @layer renderer-app @kind constants */
import { CORE_STOPPED } from './hand-play.constants';
import type { PressStop } from './press-watch.type';

const WATCH_FRAMES = 2;

const RESULT_STOPS: readonly PressStop[] = ['dialogue', 'screen-changed'];

const STOP_TEXTS: Readonly<Record<PressStop, string>> = {
  'dialogue': 'a text box opened',
  'menu': 'a menu opened',
  'screen-changed': 'the screen changed',
  'still-loading': 'a screen started to load and did not finish',
  'link-dead': 'Link died',
  'not-in-play': 'normal play ended',
  'core-stopped': CORE_STOPPED,
};

export { RESULT_STOPS, STOP_TEXTS, WATCH_FRAMES };
