/* @layer bridge-wasm @kind logic */
import { gameTime } from '../../game-time';
import { nextLands } from '../../next-land';
import { DARK_WORLD_BIT } from '../../seasons/season-land';
import type { CoreCast } from '../../shadow-casting/core-frame';
import { isLoading } from '../../shadow-casting/live-scene/is-loading';
import { LANDS_AHEAD, NO_AREA, PLAYED_MODULES } from '../../shadow-casting/live-scene/live-scene.constants';
import type { CoverKind } from '../snow-land';
import type { SnowLands } from '../snow-lands';
import { createCoverField } from './create-cover-field';
import type { CoverFieldNow } from './create-cover-field';
import { ENTRY_BYTES, FRAME_MS, LEAST_AMOUNT, LOOK_EVERY_PICTURES, OVAL_REACH, STILL_FALL } from './live-snow.constants';
import type { LiveSnow, SnowView } from './live-snow.type';
import { snowDay } from './snow-calendar';
import type { SnowDay } from './snow-calendar';
import { sunWay } from './sun-way';

interface SnowNow {
  area: number;
  ahead: readonly number[];
  sinceLook: number;
  field: CoverFieldNow | null;
  time: number;
}

const START: SnowNow = { area: NO_AREA, ahead: [], sinceLook: 0, field: null, time: -1 };

const coverOf = (area: number): CoverKind => ((area & DARK_WORLD_BIT) !== 0 ? 'ash' : 'snow');

const footOf = ({ ground, bottom, height }: CoreCast): number => {
  const high = Math.max(0, height);
  return ground >= 0 && ground - bottom <= high + OVAL_REACH ? ground : bottom + high;
};

const isOutside = ({ core, colors }: SnowView): boolean =>
  !core.room && core.isFresh && core.area !== NO_AREA && colors.entries.length === core.mask.width * core.mask.height * ENTRY_BYTES;

const createLiveSnow = (lands: SnowLands): LiveSnow => {
  const now: SnowNow = { ...START };

  const lookAhead = ({ core, project }: SnowView): void => {
    if (lands.isWorking() || core.submodule !== 0) return;
    const next = nextLands(core).slice(0, LANDS_AHEAD), land = next.find(({ area }) => !lands.find(area, coverOf(area))), tiles = land?.tiles();
    now.ahead = next.map(({ area }) => area);
    if (land && tiles) lands.look({ area: land.area, tiles, project, cover: coverOf(land.area) });
  };

  const look = (view: SnowView): void => {
    const { core, project } = view, cover = coverOf(core.area);
    now.sinceLook += 1;
    if (isLoading(core) || lands.isWorking() || (lands.find(core.area, cover) && now.sinceLook < LOOK_EVERY_PICTURES)) return;
    now.sinceLook = 0;
    const tiles = core.tiles();
    if (tiles) lands.look({ area: core.area, tiles, project, cover });
    lookAhead(view);
  };

  const arrive = ({ area, submodule }: SnowView['core']): void => {
    if (submodule !== 0 || now.area === area) return;
    now.area = area;
    now.field = null;
    lands.keep([area, ...now.ahead]);
  };

  const ticksOf = (time: number): number => {
    if (now.time < 0 || time < now.time) now.time = time;
    const ticks = Math.floor((time - now.time) / FRAME_MS + 0.1);
    if (ticks > 0) now.time += Math.min(time - now.time, ticks * FRAME_MS);
    return ticks;
  };

  const moveField = ({ core, left, top, time }: SnowView, amount: number): void => {
    const land = lands.find(core.area, coverOf(core.area)), ticks = ticksOf(time);
    if (!land || core.submodule !== 0 || now.area !== core.area) return;
    now.field ??= createCoverField(land);
    now.field.follow(land);
    if (ticks > 0 && PLAYED_MODULES.has(core.mainModule)) now.field.step({ casts: core.casts, view: { left, top, width: core.mask.width, height: core.mask.height }, amount, ticks });
  };

  const shownAreas = ({ area, submodule }: SnowView['core']): readonly number[] => (submodule === 0 ? [area] : [...new Set([area, now.area, ...now.ahead])]);

  const shown = (view: SnowView, { shares, amount, firstFall }: SnowDay): ReturnType<LiveSnow['follow']> => {
    const { core, colors, left, top, hour, isLit, shower, time } = view, { mask, casts } = core, cover = coverOf(core.area);
    const covers = shownAreas(core).flatMap((area) => {
      const land = lands.find(area, coverOf(area));
      return land && land.cover === cover ? [{ land, field: area === now.area ? now.field?.field() ?? null : null }] : [];
    });
    const land = lands.find(core.area, cover), feet = casts.map((cast) => footOf(cast) + top);
    return {
      scene: { covers, cover, amount, shares, sun: sunWay(hour), isMarked: isLit, feet, sinks: now.field?.sinks() ?? [], mask, colors, left, top },
      fall: land && {
        land, mask, feet, left, top, time, hour, cover, brightness: colors.brightness, amount: Math.max(firstFall, shower, STILL_FALL[cover]) * Math.min(1, shares.winter * 2), ...(now.field?.loose() ?? { powder: [], specks: [] }),
      },
    };
  };

  return {
    rest: () => {
      lands.clear();
      Object.assign(now, START);
    },
    follow: (view) => {
      if (view.core.room) now.area = NO_AREA;
      if (!isOutside(view)) return null;
      const day = snowDay(view.setting, gameTime.hours());
      if (!day.isNear && day.amount === 0) return null;
      arrive(view.core);
      look(view);
      if (day.amount < LEAST_AMOUNT && day.firstFall === 0) return null;
      moveField(view, day.amount);
      return shown(view, day);
    },
  };
};

export { createLiveSnow };
