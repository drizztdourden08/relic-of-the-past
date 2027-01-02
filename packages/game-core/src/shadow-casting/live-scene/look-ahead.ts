/* @layer bridge-wasm @kind logic */
import type { LandBuilder } from '../../land-builder';
import { nextLands } from '../../next-land';
import type { NextLand } from '../../next-land/next-land.type';
import type { ShadowCastingProject } from '../../shadow-casting-types';
import type { CoreLightFrame } from '../core-frame';
import type { ShadowRenderer } from '../renderer';
import { LANDS_AHEAD, LOOK_AHEAD_FRAMES, NO_AREA } from './live-scene.constants';

const choiceOf = (lands: readonly NextLand[], now: { next: number; first: number }): { first: NextLand; land: NextLand; index: number } | null => {
  const [first] = lands;
  if (!first) return null;
  const index = first.area === now.first && lands[now.next] ? now.next : 0;
  return { first, land: lands[index] ?? first, index };
};

const createLookAhead = (renderer: ShadowRenderer, builder: LandBuilder): ((project: ShadowCastingProject, core: CoreLightFrame) => void) => {
  const now = { sinceLook: LOOK_AHEAD_FRAMES - 1, next: 0, first: NO_AREA };
  return (project, core) => {
    now.sinceLook = (now.sinceLook + 1) % LOOK_AHEAD_FRAMES;
    if (now.sinceLook !== 0) return;
    const lands = nextLands(core).slice(0, LANDS_AHEAD);
    const choice = choiceOf(lands, now);
    if (!choice) return;
    const { first, land, index } = choice, tiles = land.tiles();
    const built = tiles ? builder.of({ area: land.area, project, tiles, isAhead: true }) : null, isFirst = built !== null && index === 0;
    now.first = first.area;
    now.next = isFirst && lands.length > 1 ? 1 : 0;
    if (isFirst && !core.room) renderer.prepareScene(built.scene);
  };
};

export { createLookAhead };
