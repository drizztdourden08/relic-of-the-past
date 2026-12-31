/* @layer bridge-wasm @kind logic */
import { areaTilesNow, besideKnown, besideTiles, isFlying, isLandLoading, joinsLands, landsAround, layersReady, waitsForBeside } from '../../fluid/place-tiles';
import { shownLands } from '../../fluid/shown-lands';
import { nextLands } from '../../next-land';
import { isLoading } from '../../shadow-casting/live-scene/is-loading';
import { LANDS_AHEAD, NO_AREA } from '../../shadow-casting/live-scene/live-scene.constants';
import type { SeasonLands } from '../season-land';
import { JOINED_AHEAD_PX, LOOK_EVERY_PICTURES } from './land-watch.constants';
import type { LandWatch, WatchState, WatchView } from './land-watch.type';

const createLandWatch = <Land extends { area: number }>(name: string, lands: SeasonLands<Land>): LandWatch<Land> => {
  const now: WatchState = { ahead: [], sinceLook: 0, area: NO_AREA, turn: 0, isShown: false }, palettes = new Map<number, Uint16Array>();
  const isJoined = ({ mainModule }: WatchView['core']): boolean => joinsLands(mainModule, now.isShown);

  const lookAhead = ({ core, project, hasLeaves }: WatchView): void => {
    if (lands.isWorking() || core.submodule !== 0) return;
    const next = nextLands(core).slice(0, LANDS_AHEAD), land = next.find(({ area }) => !lands.find(area)), tiles = land?.tiles();
    now.ahead = next.map(({ area }) => area);
    if (land && tiles) lands.of({ area: land.area, tiles, project, hasLeaves });
  };

  const lookJoined = ({ core, project, hasLeaves }: WatchView): void => {
    now.isShown = true;
    layersReady.set(name, (area) => !project.screens[area] || lands.find(area) !== null);
    now.ahead = landsAround(JOINED_AHEAD_PX).filter((area) => project.screens[area]);
    lands.keep([core.area, ...now.ahead]);
    now.sinceLook += 1;
    if (isLandLoading(core) || lands.isFull()) return;
    const missing = [core.area, ...now.ahead].find((area) => !lands.find(area) && !lands.isAsked(area));
    if (missing === undefined && now.sinceLook < LOOK_EVERY_PICTURES) return;
    now.sinceLook = 0;
    now.turn += 1;
    const all = [core.area, ...now.ahead], area = missing ?? (now.turn % 2 === 0 ? core.area : all[Math.floor(now.turn / 2) % all.length] ?? core.area);
    const tiles = areaTilesNow(core, area, missing === undefined);
    if (!tiles) return;
    palettes.set(area, tiles.cgram.slice());
    const order = { area, tiles, project, ...(hasLeaves === undefined ? {} : { hasLeaves: hasLeaves && !isFlying() }), beside: [], besideCount: besideKnown(core, area) };
    if (!waitsForBeside(area) && !lands.holds(order)) lands.of({ ...order, beside: besideTiles(core, area) });
  };

  const known = ({ area }: WatchView['core']): readonly Land[] => [...new Set([area, now.area, ...now.ahead])].flatMap((one) => lands.find(one) ?? []);

  return {
    known,
    area: () => now.area,
    isJoined,
    palette: (area) => palettes.get(area) ?? null,
    look: (view) => {
      const { core, project, hasLeaves } = view;
      if (isJoined(core)) return lookJoined(view);
      now.isShown = false;
      now.sinceLook += 1;
      if (isLoading(core) || lands.isWorking() || (lands.find(core.area) && now.sinceLook < LOOK_EVERY_PICTURES)) return;
      now.sinceLook = 0;
      const tiles = core.tiles();
      if (tiles) lands.of({ area: core.area, tiles, project, hasLeaves });
      lookAhead(view);
    },
    arrive: ({ area, submodule }) => {
      if (submodule !== 0 || now.area === area) return false;
      now.area = area;
      if (!now.isShown) lands.keep([area, ...now.ahead]);
      return true;
    },
    shown: (core) => {
      if (isJoined(core)) return known(core).filter(({ area }) => area === core.area || shownLands().includes(area) || isFlying());
      return core.submodule === 0 ? known(core).filter(({ area }) => area === core.area) : known(core);
    },
    rest: () => {
      layersReady.delete(name);
      lands.clear();
      now.ahead = [];
      now.area = NO_AREA;
      now.isShown = false;
      palettes.clear();
    },
  };
};

export { createLandWatch };
