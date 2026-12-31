/* @layer bridge-wasm @kind logic */
import { gameTime } from '../../game-time';
import { nextLands } from '../../next-land';
import { HOURS } from '../../shadow-casting/day-cycle/day-cycle.constants';
import { isLoading } from '../../shadow-casting/live-scene/is-loading';
import { LANDS_AHEAD, NO_AREA, PLAYED_MODULES } from '../../shadow-casting/live-scene/live-scene.constants';
import { windNow } from '../../wind-now';
import { sunFall } from '../leaf-paint';
import { petalOffer } from '../petal-glow';
import { lyingAt, seasonAt } from '../season-calendar';
import { DARK_WORLD_BIT } from '../season-land';
import type { SeasonLands } from '../season-land';
import { createLiveLeaves } from './create-live-leaves';
import { ENTRY_BYTES, LOOK_EVERY_PICTURES } from './live-season.constants';
import type { LiveSeason, SeasonView } from './live-season.type';

const canShow = ({ core, colors }: SeasonView): boolean =>
  !core.room && core.isFresh && core.area !== NO_AREA && colors.entries.length === core.mask.width * core.mask.height * ENTRY_BYTES;

const createLiveSeason = (lands: SeasonLands): LiveSeason => {
  const now: { ahead: readonly number[]; sinceLook: number; area: number } = { ahead: [], sinceLook: 0, area: NO_AREA }, leaves = createLiveLeaves();

  const lookAhead = ({ core, project, hasLeaves }: SeasonView): void => {
    if (lands.isWorking() || core.submodule !== 0) return;
    const next = nextLands(core).slice(0, LANDS_AHEAD), land = next.find(({ area }) => !lands.find(area)), tiles = land?.tiles();
    now.ahead = next.map(({ area }) => area);
    if (land && tiles) lands.of({ area: land.area, tiles, project, hasLeaves });
  };

  const look = (view: SeasonView): void => {
    const { core, project, hasLeaves } = view;
    now.sinceLook += 1;
    if (isLoading(core) || lands.isWorking() || (lands.find(core.area) && now.sinceLook < LOOK_EVERY_PICTURES)) return;
    now.sinceLook = 0;
    const tiles = core.tiles();
    if (tiles) lands.of({ area: core.area, tiles, project, hasLeaves });
    lookAhead(view);
  };

  const arrive = ({ area, submodule }: SeasonView['core']): void => {
    if (submodule !== 0 || now.area === area) return;
    now.area = area;
    lands.keep([area, ...now.ahead]);
  };

  const landsShown = ({ area, submodule }: SeasonView['core']) => {
    const known = [...new Set([area, now.area, ...now.ahead])].flatMap((one) => lands.find(one) ?? []);
    return { known, shown: submodule === 0 ? known.filter((land) => land.area === area) : known };
  };

  return {
    rest: () => {
      lands.clear();
      leaves.rest();
      now.ahead = [];
      now.area = NO_AREA;
    },
    follow: (view) => {
      const { core, colors, setting, litHour, dayMinutes, left, top, time } = view, { mask, casts, mainModule } = core, isPlaying = PLAYED_MODULES.has(mainModule);
      const days = gameTime.tick({ time, dayMinutes, isPlaying }) / HOURS;
      if (!canShow(view)) return null;
      arrive(core);
      const { autumn, winter, spring } = seasonAt(setting, days);
      if (autumn + winter + spring === 0) return null;
      look(view);
      windNow.step({ time, mainModule, middle: [left + mask.width / 2, top + mask.height / 2] });
      const { known, shown } = landsShown(core), isSpring = spring > autumn, isDark = (core.area & DARK_WORLD_BIT) !== 0, lying = lyingAt(setting, days);
      const { patches, kept } = leaves.follow({ core, lands: known, shown, left, top, time, isSpring, isPlaying, share: Math.max(autumn, spring) });
      petalOffer.make(isSpring && isDark ? { patches, left, top, width: mask.width, height: mask.height, lying: Math.min(lying, kept), time } : null);
      return {
        lands: shown, shares: { autumn, winter, spring }, isDark, mask, colors, casts, left, top,
        wind: windNow.uniforms(), seconds: time / 1000, patches, lying: Math.min(lying, kept), sun: sunFall(litHour),
      };
    },
  };
};

export { createLiveSeason };
