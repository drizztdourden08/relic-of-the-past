/* @layer renderer-stores @kind logic */
import type { BirdLandings, WorldMapSide } from '@rotp/game-core';
import type { AskedLanding } from './world-map-store.type';

const firstLanding = (landings: BirdLandings, here: WorldMapSide): AskedLanding => {
  const [atHome] = landings[here];
  const away = here === 'light' ? 'dark' : 'light';
  return { landings, here, landing: atHome ?? landings[away][0] ?? 1, side: atHome === undefined ? away : null, look: null, cursor: null };
};

export { firstLanding };
