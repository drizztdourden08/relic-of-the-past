/* @layer bridge-wasm @kind logic */
import { nextLands } from '../../next-land';
import { isLoading } from '../../shadow-casting/live-scene/is-loading';
import { LANDS_AHEAD, NO_AREA } from '../../shadow-casting/live-scene/live-scene.constants';
import type { SeasonLands } from '../season-land';
import { LOOK_EVERY_PICTURES } from './land-watch.constants';
import type { LandWatch, WatchView } from './land-watch.type';

const createLandWatch = <Land extends { area: number }>(lands: SeasonLands<Land>): LandWatch<Land> => {
  const now: { ahead: readonly number[]; sinceLook: number; area: number } = { ahead: [], sinceLook: 0, area: NO_AREA };

  const lookAhead = ({ core, project }: WatchView): void => {
    if (lands.isWorking() || core.submodule !== 0) return;
    const next = nextLands(core).slice(0, LANDS_AHEAD), land = next.find(({ area }) => !lands.find(area)), tiles = land?.tiles();
    now.ahead = next.map(({ area }) => area);
    if (land && tiles) lands.of({ area: land.area, tiles, project });
  };

  return {
    area: () => now.area,
    look: (view) => {
      const { core, project } = view;
      now.sinceLook += 1;
      if (isLoading(core) || lands.isWorking() || (lands.find(core.area) && now.sinceLook < LOOK_EVERY_PICTURES)) return;
      now.sinceLook = 0;
      const tiles = core.tiles();
      if (tiles) lands.of({ area: core.area, tiles, project });
      lookAhead(view);
    },
    arrive: ({ area, submodule }) => {
      if (submodule !== 0 || now.area === area) return false;
      now.area = area;
      lands.keep([area, ...now.ahead]);
      return true;
    },
    shown: ({ area, submodule }) => (submodule === 0 ? [area] : [...new Set([area, now.area, ...now.ahead])]).flatMap((one) => lands.find(one) ?? []),
    rest: () => {
      lands.clear();
      now.ahead = [];
      now.area = NO_AREA;
    },
  };
};

export { createLandWatch };
