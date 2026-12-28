/* @layer renderer-app @kind logic */
import { devTeleport } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import { buttonMask } from './direction-mask';
import { FACE_TAP_FRAMES, FACE_TURNS } from './ground-items.constants';
import type { ButtonPlay, Pad } from './hand-play.type';
import { pressWatch } from './press-watch';
import { WATCH_FRAMES } from './press-watch.constants';
import type { PressEnd, PressOrder, PressStep, WatchLook } from './press-watch.type';

const stepsOf = ({ button, frames, idle }: ButtonPlay): PressStep[] => [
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

const needsTurn = (core: DevCore, { direction }: ButtonPlay, turns: number): boolean => direction !== undefined
  && (turns === 0 || (turns < FACE_TURNS && devTeleport.playState(core).facing !== direction));

const playButton = async ({ core, pad, play }: PressOrder): Promise<PressEnd> => {
  const watch = pressWatch(core);
  let ran = 0;
  for (let turns = 0; needsTurn(core, play, turns); turns += 1) {
    const end = await holdStep(pad, watch, { phase: 'face', mask: buttonMask(play.direction ?? ''), frames: FACE_TAP_FRAMES });
    ran += end.ran;
    if (end.stop) return { ...end, ran };
  }
  for (const step of stepsOf(play)) {
    const end = await holdStep(pad, watch, step);
    ran += end.ran;
    if (end.stop) return { ...end, ran };
  }
  return { stop: null, phase: 'idle', ran };
};

export { playButton };
