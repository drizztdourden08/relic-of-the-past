/* @layer bridge-wasm @kind logic */
import { areaTilesNow, landsAround, openBeside, placeSources } from '../../fluid/place-tiles';
import { readCoreLight } from '../../shadow-casting/core-frame';
import { SEEN_BESIDE, windowOver } from '../../shadow-casting/joined-land';
import type { Rect } from '../../shadow-casting/joined-land';
import { groundInSteps } from './ground-in-steps';
import { joinedStanding } from './joined-standing';
import { rimmedStanding } from './rimmed-standing';
import { BESIDE_WINDOW } from './woods.constants';
import type { ColoredStanding, GroundLook, JoinedWoods, Standing, WoodsWork } from './woods.type';

const createJoinedWoods = (): JoinedWoods => {
  const known = new Map<number, ColoredStanding>(), grounds = new Map<number, GroundLook | null>();
  const now: { work: WoodsWork | null; window: Rect | null; shown: Standing | null; isChanged: boolean } = { work: null, window: null, shown: null, isChanged: false };

  const begin = (all: readonly number[]): void => {
    const area = all.find((one) => !known.has(one));
    if (area === undefined) return;
    const missing = [area, ...openBeside(area)].find((one) => !grounds.has(one)), core = missing === undefined ? null : readCoreLight();
    if (missing !== undefined) {
      const tiles = core && areaTilesNow(core, missing, false);
      if (tiles) now.work = { area: missing, ground: groundInSteps(tiles, missing), standing: null };
      else if (missing !== area) grounds.set(missing, null);
      return;
    }
    const own = grounds.get(area);
    if (own) now.work = { area, ground: null, standing: rimmedStanding(own, openBeside(area).flatMap((one) => grounds.get(one) ?? [])) };
  };

  const goOn = ({ area, ground, standing }: WoodsWork): void => {
    const look = ground?.(), found = standing?.();
    if (look) grounds.set(area, look);
    if (found) known.set(area, found);
    if (found) now.isChanged = true;
    if (look || found) now.work = null;
  };

  const forget = (all: readonly number[]): void => {
    const near = new Set(all.flatMap((one) => [one, ...openBeside(one)]));
    for (const one of known.keys()) if (!all.includes(one)) known.delete(one);
    for (const one of grounds.keys()) if (!near.has(one)) grounds.delete(one);
  };

  return {
    known: (area) => known.get(area) ?? null,
    rest: () => {
      known.clear();
      grounds.clear();
      Object.assign(now, { work: null, window: null, shown: null });
    },
    follow: (area) => {
      const view = placeSources.view(), all = [area, ...landsAround(SEEN_BESIDE.woods + BESIDE_WINDOW)];
      if (now.work) goOn(now.work);
      else begin(all);
      forget(all);
      const window = view ? windowOver(view, 'woods', now.window) : now.window;
      if (window && known.has(area) && (now.isChanged || window !== now.window)) {
        now.shown = joinedStanding(window, all.flatMap((one) => known.get(one) ?? []));
        now.isChanged = false;
      }
      now.window = window;
      return now.shown;
    },
  };
};

export { createJoinedWoods };
