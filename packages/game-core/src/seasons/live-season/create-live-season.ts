/* @layer bridge-wasm @kind logic */
import { isPreparing } from '../../fluid/place-tiles';
import { gameTime } from '../../game-time';
import { HOURS } from '../../shadow-casting/day-cycle/day-cycle.constants';
import { PLAYED_MODULES } from '../../shadow-casting/live-scene/live-scene.constants';
import { windNow } from '../../wind-now';
import { createCarriedPlants } from '../carried-plants';
import { createBareLands, createLandWatch, isUnderSky } from '../land-watch';
import { sunFall } from '../leaf-paint';
import { petalOffer } from '../petal-glow';
import { lyingAt, seasonAt } from '../season-calendar';
import { seasonGate } from '../season-gate';
import { DARK_WORLD_BIT } from '../season-land';
import { MARK_CHANNELS } from '../season-land/season-land.constants';
import type { SeasonLand, SeasonLands } from '../season-land';
import { createLiveLeaves } from './create-live-leaves';
import type { LiveSeason } from './live-season.type';

const createLiveSeason = (lands: SeasonLands): LiveSeason => {
  const watch = createLandWatch('season', lands), leaves = createLiveLeaves(), plantsAt = createCarriedPlants();
  const bareLands = createBareLands<SeasonLand>((size) => ({ ...size, marks: new Uint8Array(MARK_CHANNELS), leaves: null, isBare: true }));
  return {
    rest: () => {
      watch.rest();
      leaves.rest();
    },
    follow: (view) => {
      const { core, colors, litHour, dayMinutes, left, top, time } = view, { mask, casts, mainModule } = core, isPlaying = PLAYED_MODULES.has(mainModule);
      const hours = gameTime.tick({ time, dayMinutes, isPlaying }), days = hours / HOURS, setting = seasonGate.pass(view.setting, core, hours);
      const isEarly = isPreparing();
      if (!isEarly && !isUnderSky(view)) return null;
      if (!isEarly) watch.arrive(core);
      const { autumn, winter, spring } = seasonAt(setting, days);
      if (autumn + winter + spring === 0) return null;
      watch.look(view);
      if (isEarly) return null;
      const known = watch.known(core), shown = watch.shown(core), isSpring = spring > autumn, isDark = (core.area & DARK_WORLD_BIT) !== 0, lying = lyingAt(setting, days);
      const { patches, kept } = leaves.follow({ core, lands: known, shown, left, top, time, isSpring, isPlaying, share: Math.max(autumn, spring) });
      petalOffer.make(isSpring && isDark ? { patches, left, top, width: mask.width, height: mask.height, lying: Math.min(lying, kept), time } : null);
      return {
        paletteOf: watch.isJoined(core) ? watch.palette : null, lands: [...shown, ...bareLands(watch.missing(core))], shares: { autumn, winter, spring }, isDark, mask, colors, casts, plants: plantsAt({ casts, left, top }), left, top,
        wind: windNow.uniforms(), seconds: time / 1000, patches, lying: Math.min(lying, kept), sun: sunFall(litHour),
      };
    },
  };
};

export { createLiveSeason };
