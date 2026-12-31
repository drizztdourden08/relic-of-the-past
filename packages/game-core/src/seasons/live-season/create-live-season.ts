/* @layer bridge-wasm @kind logic */
import { gameTime } from '../../game-time';
import { nextLands } from '../../next-land';
import { HOURS } from '../../shadow-casting/day-cycle/day-cycle.constants';
import { isLoading } from '../../shadow-casting/live-scene/is-loading';
import { LANDS_AHEAD, NO_AREA, PLAYED_MODULES } from '../../shadow-casting/live-scene/live-scene.constants';
import { windNow } from '../../wind-now';
import { seasonAt } from '../season-calendar';
import { DARK_WORLD_BIT } from '../season-land';
import type { SeasonLands } from '../season-land';
import { ENTRY_BYTES, LOOK_EVERY_PICTURES } from './live-season.constants';
import type { LiveSeason, SeasonView } from './live-season.type';

const createLiveSeason = (lands: SeasonLands): LiveSeason => {
  const now: { ahead: readonly number[]; sinceLook: number; area: number } = { ahead: [], sinceLook: 0, area: NO_AREA };

  const lookAhead = ({ core, project }: SeasonView): void => {
    if (lands.isWorking() || core.submodule !== 0) return;
    const next = nextLands(core).slice(0, LANDS_AHEAD), land = next.find(({ area }) => !lands.find(area)), tiles = land?.tiles();
    now.ahead = next.map(({ area }) => area);
    if (land && tiles) lands.of({ area: land.area, tiles, project });
  };

  const look = (view: SeasonView): void => {
    const { core, project } = view;
    now.sinceLook += 1;
    if (isLoading(core) || lands.isWorking() || (lands.find(core.area) && now.sinceLook < LOOK_EVERY_PICTURES)) return;
    now.sinceLook = 0;
    const tiles = core.tiles();
    if (tiles) lands.of({ area: core.area, tiles, project });
    lookAhead(view);
  };

  const arrive = (area: number): void => {
    if (now.area === area) return;
    now.area = area;
    lands.keep([area, ...now.ahead]);
  };

  const shownAreas = ({ area, submodule }: SeasonView['core']): readonly number[] =>
    (submodule === 0 ? [area] : [...new Set([area, now.area, ...now.ahead])]);

  return {
    rest: () => {
      lands.clear();
      now.ahead = [];
      now.area = NO_AREA;
    },
    follow: (view) => {
      const { core, colors, setting, dayMinutes, left, top, time } = view;
      const hours = gameTime.tick({ time, dayMinutes, isPlaying: PLAYED_MODULES.has(core.mainModule) });
      if (core.room || !core.isFresh || core.area === NO_AREA || colors.entries.length !== core.mask.width * core.mask.height * ENTRY_BYTES) return null;
      if (core.submodule === 0) arrive(core.area);
      const { autumn, winter, spring } = seasonAt(setting, hours / HOURS);
      if (autumn + winter + spring === 0) return null;
      look(view);
      windNow.step({ time, mainModule: core.mainModule, middle: [left + core.mask.width / 2, top + core.mask.height / 2] });
      return {
        lands: shownAreas(core).flatMap((area) => lands.find(area) ?? []), shares: { autumn, winter, spring },
        isDark: (core.area & DARK_WORLD_BIT) !== 0, mask: core.mask, colors, wind: windNow.uniforms(), seconds: time / 1000, left, top,
      };
    },
  };
};

export { createLiveSeason };
