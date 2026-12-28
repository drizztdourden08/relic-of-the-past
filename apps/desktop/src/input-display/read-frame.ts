/* @layer renderer-lib @kind logic */
import type { InputManager } from '@app/input/input-manager/input-manager';
import { unfocusedInputAllowed } from '@app/input/input-manager/unfocused-input-allowed';
import { windowHasFocus } from '@app/input/input-manager/window-has-focus';
import { EMPTY_FRAME } from './input-display.constants';
import type { DisplayFrame, PadReading } from './input-display.type';
import { steadyReading } from './steady-reading';

const isSame = (last: DisplayFrame, next: DisplayFrame): boolean => {
  const held = Object.keys(next.readings);
  return next.keys.length === last.keys.length
    && next.keys.every((code, at) => code === last.keys[at])
    && held.length === Object.keys(last.readings).length
    && held.every((key) => next.readings[key] === last.readings[key]);
};

const readFrame = (manager: InputManager, last: DisplayFrame): DisplayFrame => {
  const readings: Record<string, PadReading> = {};
  const isLive = windowHasFocus() || unfocusedInputAllowed();
  if (isLive) manager.hidStates.forEach((live, key) => { readings[key] = steadyReading(last.readings[key], live); });
  const next = isLive ? { readings, keys: [...manager.allPressedKeys] } : EMPTY_FRAME;
  return isSame(last, next) ? last : next;
};

export { readFrame };
