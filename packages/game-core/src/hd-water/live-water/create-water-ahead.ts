/* @layer bridge-wasm @kind logic */
import type { LandBuilder } from '../../land-builder';
import { nextLands } from '../../next-land';
import type { ShadowCastingProject } from '../../shadow-casting-types';
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import { LOOK_AHEAD_FRAMES } from '../../shadow-casting/live-scene/live-scene.constants';
import type { KnownPlace, PlaceTiles, WaterAhead } from './live-water.type';
import { outsidePlace } from './outside-place';
import { sameList } from './same-list';
import { withHeights } from './with-heights';

const matches = (place: KnownPlace | undefined, { words, classes }: PlaceTiles): place is KnownPlace =>
  place !== undefined && sameList(place.words, words) && sameList(place.classes, classes);

const createWaterAhead = (builder: LandBuilder): WaterAhead => {
  const known = new Map<number, KnownPlace>(), now = { sinceLook: 0, turn: 0, wanted: [] as number[] };

  const prepare = (project: ShadowCastingProject | null, { key, isRoom, home, read }: ReturnType<typeof outsidePlace>): void => {
    const found = read(), before = known.get(key);
    if (!found) return;
    const isSame = matches(before, found);
    if (isSame && before.hasHeights) return;
    const place = isSame ? before : { key, isRoom, home, words: found.words, classes: found.classes, grounds: found.grounds(), hasHeights: false };
    known.set(key, withHeights(place, found.tiles, { project, builder, isAhead: true }));
  };

  return {
    rest: () => {
      known.clear();
      Object.assign(now, { sinceLook: 0, turn: 0, wanted: [] });
    },
    grounds: () => now.wanted.flatMap((key) => known.get(key)?.grounds ?? []),
    look: (core: CoreLightFrame, project: ShadowCastingProject | null) => {
      now.sinceLook = (now.sinceLook + 1) % LOOK_AHEAD_FRAMES;
      if (now.sinceLook !== 0) return;
      const lands = nextLands(core);
      now.wanted = lands.map(({ area }) => area);
      for (const key of known.keys()) if (!now.wanted.includes(key)) known.delete(key);
      const next = lands[now.turn % Math.max(1, lands.length)];
      now.turn += 1;
      if (next) prepare(project, outsidePlace(next.area, next.tiles));
    },
    take: (key: number, found: PlaceTiles) => {
      const place = known.get(key);
      return matches(place, found) ? place : null;
    },
  };
};

export { createWaterAhead };
