/* @layer bridge-wasm @kind logic */
import { isFlying } from '../../fluid/place-tiles';
import { shownLands } from '../../fluid/shown-lands';
import { rainGround } from '../rain-ground';
import type { WeatherState } from '../weather-now';
import { hasColors, woods } from '../woods';
import { GROW_MS, NO_PUDDLES, OTHER_WORLD_BIT, STAY_MS } from './puddles.constants';
import { createJoinedPuddles } from './create-joined-puddles';
import { puddlesInSteps } from './puddles-in-steps';
import type { PuddleInputs, PuddlesNow, PuddlesShown } from './puddles.type';

const createPuddles = (): { of: (state: WeatherState) => PuddlesShown } => {
  const now: PuddlesNow = { standing: null, area: -1, time: -1, changedAt: 0, shownArea: -1, shownAt: 0, next: null, coming: null, found: NO_PUDDLES }, joined = createJoinedPuddles();

  const enter = (area: number, time: number): void => {
    const isOtherWorld = now.area < 0 || ((area ^ now.area) & OTHER_WORLD_BIT) !== 0;
    Object.assign(now, { area, changedAt: time, next: null, coming: null, found: isOtherWorld ? NO_PUDDLES : now.found });
  };

  const show = (found: PuddleInputs, time: number): void => {
    const isFirst = now.shownArea !== now.area;
    Object.assign(now, { found, coming: null, shownArea: now.area, shownAt: isFirst ? time : now.shownAt });
  };

  const goOn = (area: number, time: number): void => {
    const standing = woods.standing(area, time);
    if (hasColors(standing) && now.standing !== standing) Object.assign(now, { standing, next: puddlesInSteps({ standing, ground: rainGround.at(area, time) }) });
    const coming = now.next?.() ?? null;
    if (coming) Object.assign(now, { coming, next: null });
    if (now.coming && time - now.changedAt > STAY_MS) show(now.coming, time);
  };

  return {
    of: ({ area, pools, time }) => {
      if (pools <= 0) return { ...NO_PUDDLES, grown: 0 };
      if (shownLands().length > 0 || isFlying()) return joined.follow(area, time);
      joined.rest();
      if (time !== now.time) {
        now.time = time;
        if (now.area !== area) enter(area, time);
        goOn(area, time);
      }
      return { ...now.found, grown: Math.min(1, (time - now.shownAt) / GROW_MS) };
    },
  };
};

export { createPuddles };
