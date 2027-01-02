/* @layer bridge-wasm @kind logic */
import { areaTilesNow, landsAround, openBeside, placeSources } from '../../fluid/place-tiles';
import { copyTiles } from '../../land-builder/copy-tiles';
import { readCoreLight } from '../../shadow-casting/core-frame';
import { SEEN_BESIDE, windowOver } from '../../shadow-casting/joined-land';
import type { Rect } from '../../shadow-casting/joined-land';
import { joinedStanding } from './joined-standing';
import { woodsAside } from './woods-aside';
import { BESIDE_WINDOW } from './woods.constants';
import type { ColoredStanding, GroundLook, GroundShape, InSteps, JoinedWoods, Standing, WoodsWork } from './woods.type';

const shapeOf = ({ area, width, height, home, ground }: GroundLook): GroundShape => ({ area, width, height, home, ground });

const standingOf = (own: GroundLook, beside: readonly GroundLook[]): InSteps<ColoredStanding> =>
  woodsAside({ area: own.area, own: shapeOf(own), beside: beside.map(shapeOf) }, ({ standing }) => standing && { ...standing, colors: own.colors });

const createJoinedWoods = (): JoinedWoods => {
  const known = new Map<number, ColoredStanding>(), grounds = new Map<number, GroundLook | null>();
  const now: { work: WoodsWork | null; window: Rect | null; shown: Standing | null; isChanged: boolean } = { work: null, window: null, shown: null, isChanged: false };

  const begin = (all: readonly number[]): void => {
    const area = all.find((one) => !known.has(one));
    if (area === undefined) return;
    const missing = [area, ...openBeside(area)].find((one) => !grounds.has(one)), core = missing === undefined ? null : readCoreLight();
    if (missing !== undefined) {
      const tiles = core && areaTilesNow(core, missing, false);
      if (tiles) now.work = { area: missing, ground: woodsAside({ area: missing, tiles: copyTiles(tiles), isJoined: true }, ({ look }) => look), standing: null };
      else if (missing !== area) grounds.set(missing, null);
      return;
    }
    const own = grounds.get(area);
    if (own) now.work = { area, ground: null, standing: standingOf(own, openBeside(area).flatMap((one) => grounds.get(one) ?? [])) };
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
