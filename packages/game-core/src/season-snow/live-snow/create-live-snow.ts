/* @layer bridge-wasm @kind logic */
import { isPreparing } from '../../fluid/place-tiles';
import { gameTime } from '../../game-time';
import { SWORD_GROVE } from '../../hd-weather/weather-now/weather-now.constants';
import { createBareLands, createLandWatch, isUnderSky } from '../../seasons/land-watch';
import { seasonGate } from '../../seasons/season-gate';
import type { SeasonLands } from '../../seasons/season-land';
import type { CoreCast } from '../../shadow-casting/core-frame';
import { PLAYED_MODULES } from '../../shadow-casting/live-scene/live-scene.constants';
import { SPRITE_KIND } from '../snow-field';
import { coverOf, HOLD } from '../snow-land';
import { LOOK } from '../snow-land/snow-land.constants';
import type { SnowLand } from '../snow-land';
import { createCoverField } from './create-cover-field';
import { toppingsOf } from '../snow-cap';
import type { CoverFieldNow, LiveSnow, SnowDay, SnowShown, SnowView } from './live-snow.type';
import { createTicks } from './create-ticks';
import { LEAST_AMOUNT, OVAL_REACH, RAIN, SEATED_HOSTS, STILL_FALL, UNDER_NO_SNOW } from './live-snow.constants';
import { snowDay } from './snow-calendar';
import { sunWay } from './sun-way';

const footOf = ({ kind, id, ground, bottom, height }: CoreCast): number => {
  if (kind === SPRITE_KIND && SEATED_HOSTS.has(id)) return UNDER_NO_SNOW;
  const high = Math.max(0, height);
  return ground >= 0 && ground - bottom <= high + OVAL_REACH ? ground : bottom + high;
};

const rainOver = ({ core, rain }: SnowView): number => (core.hasRainLayer ? 1 : rain);

const fallOver = (view: SnowView, { shares, firstFall }: SnowDay): number =>
  Math.max(firstFall, view.shower, STILL_FALL[coverOf(view.core.area)]) * Math.min(1, shares.winter * 2) * Math.max(0, 1 - rainOver(view) * RAIN.stops);

const createLiveSnow = (lands: SeasonLands<SnowLand>): LiveSnow => {
  const watch = createLandWatch('snow', lands), ticksAt = createTicks(), fields = new Map<number, CoverFieldNow>();
  const bareLands = createBareLands<SnowLand>((size) => ({ ...size, cover: coverOf(size.area), hold: new Float32Array(HOLD.channels), look: new Uint8Array(LOOK.channels), isBare: true }));

  const moveField = (view: SnowView, day: SnowDay): void => {
    const { core, left, top, time } = view, { area, submodule, mainModule, casts, mask: { width, height } } = core, land = lands.find(area), ticks = ticksAt(time);
    if (!land || submodule !== 0) return;
    const field = fields.get(area) ?? createCoverField(land);
    fields.set(area, field);
    field.follow(land);
    if (ticks > 0 && PLAYED_MODULES.has(mainModule)) field.step({ casts, view: { left, top, width, height }, amount: day.amount, fall: fallOver(view, day), ticks, isWet: rainOver(view) > RAIN.wets });
  };

  const shown = (view: SnowView, day: SnowDay): SnowShown => {
    const { shares, amount } = day, { core, colors, left, top, hour, isLit, time } = view, { mask, casts, area } = core, cover = coverOf(area), land = lands.find(area), own = fields.get(area), feet = casts.map((cast) => footOf(cast) + top), { powder, specks } = own?.loose() ?? { powder: [], specks: [] };
    const covers = [...watch.shown(core), ...bareLands(watch.missing(core))].filter((known) => known.cover === cover).map((known) => ({ land: known, field: fields.get(known.area)?.field() ?? null })), isJoined = watch.isJoined(core);
    return {
      scene: { paletteOf: isJoined ? watch.palette : null, covers, cover, amount, shares, sun: sunWay(hour), isMarked: isLit, feet, sinks: own?.sinks() ?? [], toppings: toppingsOf({ casts, cap: own?.cap() ?? 0, amount }), mask, colors, left, top },
      fall: land && { around: isJoined ? watch.known(core).filter((known) => known !== land) : null, land, mask, feet, left, top, time, hour, cover, brightness: colors.brightness, amount: fallOver(view, day), powder, specks },
    };
  };

  const snowing = (view: SnowView): SnowDay | null => {
    const { core } = view, hours = gameTime.hours(), setting = seasonGate.pass(view.setting, core, hours);
    if (core.area === SWORD_GROVE || !(isPreparing() || isUnderSky(view))) return null;
    const day = snowDay(setting, hours);
    return day.isNear || day.amount !== 0 ? day : null;
  };

  const rest = (): void => {
    watch.rest();
    fields.clear();
  };

  return {
    rest,
    follow: (view) => {
      const { core } = view, day = snowing(view);
      if (core.room) fields.clear();
      if (!day) return null;
      if (isPreparing()) {
        watch.look(view);
        return null;
      }
      if (watch.arrive(core) && !watch.isJoined(core)) fields.clear();
      watch.look(view);
      for (const area of fields.keys()) if (!lands.find(area)) fields.delete(area);
      if (day.amount < LEAST_AMOUNT && day.firstFall === 0) return null;
      moveField(view, day);
      return shown(view, day);
    },
  };
};

export { createLiveSnow };
