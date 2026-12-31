/* @layer bridge-wasm @kind logic */
import type { LandBuilder } from '../../land-builder';
import { nextLands } from '../../next-land';
import type { ShadowCastingProject } from '../../shadow-casting-types';
import type { CoreLightFrame } from '../core-frame';
import type { ShadowRenderer } from '../renderer';
import { LANDS_AHEAD, LOOK_AHEAD_FRAMES } from './live-scene.constants';

const createLookAhead = (renderer: ShadowRenderer, builder: LandBuilder): ((project: ShadowCastingProject, core: CoreLightFrame) => void) => {
  const now = { sinceLook: 0 };
  return (project, core) => {
    now.sinceLook = (now.sinceLook + 1) % LOOK_AHEAD_FRAMES;
    if (now.sinceLook !== 0 || core.submodule !== 0) return;
    for (const [at, { area, tiles: read }] of nextLands(core).slice(0, LANDS_AHEAD).entries()) {
      const tiles = read(), built = tiles ? builder.of({ area, project, tiles, isAhead: true }) : null;
      if (!built) return;
      if (at === 0) renderer.prepareScene(built.scene);
    }
  };
};

export { createLookAhead };
