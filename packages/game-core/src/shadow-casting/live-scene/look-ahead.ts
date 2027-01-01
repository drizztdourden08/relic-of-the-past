/* @layer bridge-wasm @kind logic */
import type { LandBuilder } from '../../land-builder';
import { nextLands } from '../../next-land';
import type { ShadowCastingProject } from '../../shadow-casting-types';
import type { CoreLightFrame } from '../core-frame';
import type { ShadowRenderer } from '../renderer';
import { LANDS_AHEAD, LOOK_AHEAD_FRAMES, NO_AREA } from './live-scene.constants';

const createLookAhead = (renderer: ShadowRenderer, builder: LandBuilder): ((project: ShadowCastingProject, core: CoreLightFrame) => void) => {
  const now = { sinceLook: LOOK_AHEAD_FRAMES - 1, next: 0, first: NO_AREA };
  return (project, core) => {
    now.sinceLook = (now.sinceLook + 1) % LOOK_AHEAD_FRAMES;
    if (now.sinceLook !== 0) return;
    const lands = nextLands(core).slice(0, LANDS_AHEAD);
    const first = lands[0];
    if (!first) return;
    const index = first.area === now.first && lands[now.next] ? now.next : 0;
    const land = lands[index] ?? first, tiles = land.tiles();
    const built = tiles ? builder.of({ area: land.area, project, tiles, isAhead: true }) : null;
    now.first = first.area;
    now.next = built && index === 0 && lands.length > 1 ? 1 : 0;
    if (built && index === 0 && !core.room) renderer.prepareScene(built.scene);
  };
};

export { createLookAhead };
