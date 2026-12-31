/* @layer bridge-wasm @kind logic */
import type { LandBuilder } from '../../land-builder';
import { nextLands } from '../../next-land';
import type { ShadowCastingProject } from '../../shadow-casting-types';
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import { LANDS_AHEAD, LOOK_AHEAD_FRAMES } from '../../shadow-casting/live-scene/live-scene.constants';
import type { KnownPlace, PlaceTiles, WaterAhead } from './live-water.type';
import { outsidePlace } from './outside-place';
import { sameList } from './same-list';
import { withHeights } from './with-heights';

const createWaterAhead = (builder: LandBuilder): WaterAhead => {
  const now: { known: readonly KnownPlace[]; sinceLook: number } = { known: [], sinceLook: 0 };

  const prepare = (project: ShadowCastingProject | null, { key, isRoom, home, read }: ReturnType<typeof outsidePlace>): boolean => {
    const found = read(), before = now.known.find((place) => place.key === key);
    if (!found) return false;
    const isSame = before !== undefined && sameList(before.words, found.words) && sameList(before.classes, found.classes);
    if (isSame && before.hasHeights) return false;
    const place = isSame ? before : { key, isRoom, home, words: found.words, classes: found.classes, grounds: found.grounds(), hasHeights: false };
    now.known = [...now.known.filter((known) => known.key !== key), withHeights(place, found.tiles, { project, builder, isAhead: true })].slice(-LANDS_AHEAD);
    return true;
  };

  return {
    look: (core: CoreLightFrame, project: ShadowCastingProject | null) => {
      now.sinceLook = (now.sinceLook + 1) % LOOK_AHEAD_FRAMES;
      if (now.sinceLook !== 0 || core.submodule !== 0 || core.room) return;
      nextLands(core).slice(0, LANDS_AHEAD).some(({ area, tiles }) => prepare(project, outsidePlace(area, tiles)));
    },
    take: (key: number, { words }: PlaceTiles) => now.known.find((place) => place.key === key && sameList(place.words, words)) ?? null,
  };
};

export { createWaterAhead };
