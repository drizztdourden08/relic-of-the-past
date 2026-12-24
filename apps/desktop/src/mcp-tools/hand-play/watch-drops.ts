/* @layer renderer-app @kind logic */
import { devTeleport } from '@rotp/game-core';
import type { DevCore, Point } from '@rotp/game-core';
import { WATCH_SLACK_PX } from './collect-drops.constants';
import type { DropCase, DropWatch } from './collect-drops.type';
import type { MoveMethod, Pad } from './hand-play.type';
import { liveDrops } from './live-drops';
import type { GroundDrop } from './live-drops.type';
import { screenKey } from './screen-key';
import { touchesDrop } from './touches-drop';

const isSame = (one: GroundDrop, other: GroundDrop): boolean => one.slot === other.slot && one.kind === other.kind;

const newCase = (drop: GroundDrop): DropCase =>
  ({ drop, fate: 'ground', method: 'missed', stop: 'no-path', tries: 0, aimed: drop.world });

const watchDrops = (core: DevCore, pad: Pad, key: string): DropWatch => {
  const cases: DropCase[] = [];
  let last: Point = devTeleport.playState(core).world;

  const settle = (item: DropCase, at: Point, method: MoveMethod): void => {
    const isTouched = [last, at].some((spot) => touchesDrop(item.drop, spot, WATCH_SLACK_PX));
    item.fate = isTouched ? 'picked' : 'gone';
    if (!isTouched) return;
    item.method = method;
    item.stop = 'arrived';
  };

  const watch: DropWatch = {
    cases,
    method: 'walked',
    look: () => {
      const report = devTeleport.playState(core);
      if (screenKey(report) !== key) return;
      const drops = liveDrops(core);
      const open = cases.filter(({ fate }) => fate === 'ground');
      for (const item of open) {
        const now = drops.find((drop) => isSame(drop, item.drop));
        if (now) item.drop = now;
        else settle(item, report.world, watch.method);
      }
      cases.push(...drops.filter((drop) => !open.some((item) => isSame(drop, item.drop))).map(newCase));
      last = report.world;
    },
    pad: {
      isOutOfTime: pad.isOutOfTime,
      hold: async (mask, frames) => {
        const ran = await pad.hold(mask, frames);
        watch.look();
        return ran;
      },
    },
  };

  watch.look();
  return watch;
};

export { watchDrops };
