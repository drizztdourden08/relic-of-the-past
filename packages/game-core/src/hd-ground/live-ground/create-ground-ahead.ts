/* @layer bridge-wasm @kind logic */
import { nextLands } from '../../next-land';
import type { NextLand } from '../../next-land';
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { LANDS_AHEAD, LOOK_AHEAD_FRAMES } from '../../shadow-casting/live-scene/live-scene.constants';
import type { GroundAhead, GroundStore } from './live-ground.type';
import { shownTiles } from './shown-tiles';

const createGroundAhead = (store: GroundStore): GroundAhead => {
  const now: { lands: readonly NextLand[]; sinceLook: number } = { lands: [], sinceLook: 0 };
  return {
    keys: () => now.lands.map(({ area }) => area),
    forget: () => { now.lands = []; },
    look: (core: CoreLightFrame) => {
      if (store.isBuilding()) return;
      now.sinceLook = (now.sinceLook + 1) % LOOK_AHEAD_FRAMES;
      if (now.sinceLook !== 0) return;
      const lands = nextLands(core).slice(0, LANDS_AHEAD);
      if (lands.length > 0) now.lands = lands;
      const next = lands.find(({ area }) => !store.find(area)), tiles = shownTiles(next?.tiles() ?? null);
      if (next && tiles) store.build({ key: next.area, isRoom: false, home: areaHome(next.area), tiles });
    },
  };
};

export { createGroundAhead };
