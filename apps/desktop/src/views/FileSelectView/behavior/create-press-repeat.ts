/* @layer renderer-hud @kind logic */
import type { HudMenuPress } from '@rotp/hud';
import { REPEAT_AFTER_MS, REPEAT_EVERY_MS, REPEATED_PRESSES } from '../FileSelectView.constants';

const createPressRepeat = (onPress: (on: HudMenuPress) => void): ((held: readonly HudMenuPress[]) => void) => {
  let now: HudMenuPress | undefined;
  let next = 0;
  return (held) => {
    const on = held.find((press) => REPEATED_PRESSES.has(press));
    const time = performance.now();
    if (on !== now) {
      now = on;
      next = time + REPEAT_AFTER_MS;
      return;
    }
    if (on === undefined || time < next) return;
    next = time + REPEAT_EVERY_MS;
    onPress(on);
  };
};

export { createPressRepeat };
