/* @layer renderer-lib @kind logic */
import { AXIS_PRESSED, KEYBOARD_KEY } from './input-display.constants';
import type { DisplayFrame, PadReading } from './input-display.type';

const isFresh = (last: PadReading | undefined, next: PadReading): boolean =>
  next.buttons.some((down, at) => down && last?.buttons[at] !== true)
  || next.axes.some((value, at) => Math.abs(value) >= AXIS_PRESSED && Math.abs(last?.axes[at] ?? 0) < AXIS_PRESSED);

const pressedDevice = (last: DisplayFrame, next: DisplayFrame): string | null => {
  const pad = Object.keys(next.readings).find((key) => {
    const reading = next.readings[key];
    return reading !== undefined && reading !== last.readings[key] && isFresh(last.readings[key], reading);
  });
  if (pad) return pad;
  return next.keys.some((code) => !last.keys.includes(code)) ? KEYBOARD_KEY : null;
};

export { pressedDevice };
