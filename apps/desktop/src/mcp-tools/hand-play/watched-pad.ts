/* @layer renderer-app @kind logic */
import type { DevCore } from '@rotp/game-core';
import type { Pad } from './hand-play.type';
import { linkHurt } from './link-hurt';
import type { TurnStop, WatchedPad } from './play-turn.type';
import { pressWatch } from './press-watch';
import { WATCH_FRAMES } from './press-watch.constants';

const watchedPad = (core: DevCore, raw: Pad): WatchedPad => {
  const watch = pressWatch(core);
  const hurt = linkHurt(core);
  let found: TurnStop | null = null;
  const look = (): void => {
    const { stop } = watch();
    found ??= hurt() > 0 ? 'hurt' : stop;
  };
  const hold = async (mask: number, frames: number): Promise<boolean> => {
    for (let left = frames; left > 0 && !found; left -= WATCH_FRAMES) {
      if (!(await raw.hold(mask, Math.min(left, WATCH_FRAMES)))) return false;
      look();
    }
    return true;
  };
  return {
    pad: { hold, isOutOfTime: () => found !== null || raw.isOutOfTime() },
    seen: () => found,
    look,
  };
};

export { watchedPad };
