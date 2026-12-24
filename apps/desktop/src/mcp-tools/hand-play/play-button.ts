/* @layer renderer-app @kind logic */
import { buttonMask } from './direction-mask';
import { FACE_TAP_FRAMES } from './ground-items.constants';
import type { ButtonPlay, Pad } from './hand-play.type';
import { pressWatch } from './press-watch';
import { WATCH_FRAMES } from './press-watch.constants';
import type { PressEnd, PressOrder, PressStep, WatchLook } from './press-watch.type';

const stepsOf = ({ direction, button, frames, idle }: ButtonPlay): PressStep[] => [
  ...(direction === undefined ? [] : [{ phase: 'face', mask: buttonMask(direction), frames: FACE_TAP_FRAMES } as const]),
  { phase: 'press', mask: buttonMask(button), frames },
  { phase: 'idle', mask: 0, frames: idle },
];

const holdStep = async (pad: Pad, watch: () => WatchLook, { phase, mask, frames }: PressStep): Promise<PressEnd> => {
  let ran = 0;
  for (let left = frames; left > 0; left -= WATCH_FRAMES) {
    const chunk = Math.min(left, WATCH_FRAMES);
    if (!(await pad.hold(mask, chunk))) return { stop: 'core-stopped', phase, ran };
    const { stop, waited } = watch();
    ran += chunk + waited;
    if (stop) return { stop, phase, ran };
    if (pad.isOutOfTime() && left > chunk) return { stop: 'time-limit', phase, ran };
  }
  return { stop: null, phase, ran };
};

const playButton = async ({ core, pad, play }: PressOrder): Promise<PressEnd> => {
  const watch = pressWatch(core);
  let ran = 0;
  for (const step of stepsOf(play)) {
    const end = await holdStep(pad, watch, step);
    ran += end.ran;
    if (end.stop) return { ...end, ran };
  }
  return { stop: null, phase: 'idle', ran };
};

export { playButton };
