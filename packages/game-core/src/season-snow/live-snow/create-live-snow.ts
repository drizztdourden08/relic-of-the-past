/* @layer bridge-wasm @kind logic */
import { gameTime } from '../../game-time';
import { SWORD_GROVE } from '../../hd-weather/weather-now/weather-now.constants';
import { createLandWatch, isUnderSky } from '../../seasons/land-watch';
import { seasonGate } from '../../seasons/season-gate';
import type { SeasonLands } from '../../seasons/season-land';
import type { CoreCast } from '../../shadow-casting/core-frame';
import { PLAYED_MODULES } from '../../shadow-casting/live-scene/live-scene.constants';
import { coverOf } from '../snow-land';
import type { SnowLand } from '../snow-land';
import { createCoverField } from './create-cover-field';
import type { CoverFieldNow, LiveSnow, SnowDay, SnowShown, SnowView } from './live-snow.type';
import { createTicks } from './create-ticks';
import { LEAST_AMOUNT, OVAL_REACH, RAIN, STILL_FALL } from './live-snow.constants';
import { snowDay } from './snow-calendar';
import { sunWay } from './sun-way';

const footOf = ({ ground, bottom, height }: CoreCast): number => {
  const high = Math.max(0, height);
  return ground >= 0 && ground - bottom <= high + OVAL_REACH ? ground : bottom + high;
};

const rainOver = ({ core, rain }: SnowView): number => (core.hasRainLayer ? 1 : rain);

const createLiveSnow = (lands: SeasonLands<SnowLand>): LiveSnow => {
  const watch = createLandWatch(lands), ticksAt = createTicks(), now: { field: CoverFieldNow | null } = { field: null };

  const moveField = (view: SnowView, amount: number): void => {
    const { core, left, top, time } = view, { area, submodule, mainModule, casts, mask: { width, height } } = core, land = lands.find(area), ticks = ticksAt(time);
    if (!land || submodule !== 0) return;
    now.field ??= createCoverField(land);
    now.field.follow(land);
    if (ticks > 0 && PLAYED_MODULES.has(mainModule)) now.field.step({ casts, view: { left, top, width, height }, amount, ticks, isWet: rainOver(view) > RAIN.wets });
  };

  const shown = (view: SnowView, { shares, amount, firstFall }: SnowDay): SnowShown => {
    const { core, colors, left, top, hour, isLit, shower, time } = view, { mask, casts, area } = core, cover = coverOf(area), land = lands.find(area), feet = casts.map((cast) => footOf(cast) + top), { powder, specks } = now.field?.loose() ?? { powder: [], specks: [] };
    const covers = watch.shown(core).filter((known) => known.cover === cover).map((known) => ({ land: known, field: known.area === watch.area() ? now.field?.field() ?? null : null }));
    const fall = Math.max(firstFall, shower, STILL_FALL[cover]) * Math.min(1, shares.winter * 2) * Math.max(0, 1 - rainOver(view) * RAIN.stops);
    return {
      scene: { covers, cover, amount, shares, sun: sunWay(hour), isMarked: isLit, feet, sinks: now.field?.sinks() ?? [], mask, colors, left, top },
      fall: land && { land, mask, feet, left, top, time, hour, cover, brightness: colors.brightness, amount: fall, powder, specks },
    };
  };

  const rest = (): void => {
    watch.rest();
    now.field = null;
  };

  return {
    rest,
    follow: (view) => {
      const { core } = view, hours = gameTime.hours(), setting = seasonGate.pass(view.setting, core, hours);
      if (core.room) now.field = null;
      if (!isUnderSky(view) || core.area === SWORD_GROVE) return null;
      const day = snowDay(setting, hours);
      if (!day.isNear && day.amount === 0) return null;
      if (watch.arrive(core)) now.field = null;
      watch.look(view);
      if (day.amount < LEAST_AMOUNT && day.firstFall === 0) return null;
      moveField(view, day.amount);
      return shown(view, day);
    },
  };
};

export { createLiveSnow };
