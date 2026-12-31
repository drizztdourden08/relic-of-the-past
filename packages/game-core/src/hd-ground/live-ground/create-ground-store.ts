/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { spotsOfKind } from '../ground-cuts';
import { KIND, kindsInSteps, patchKinds } from '../ground-kinds';
import type { GroundParts } from '../ground-surfaces';
import { changedCells } from './changed-cells';
import { isMarked } from './is-marked';
import { ALL_PARTS, KEPT_GROUNDS, STEP_BUDGET_MS } from './live-ground.constants';
import type { ComingGround, GroundStore, KnownGround } from './live-ground.type';
import { markOf } from './mark-of';

const createGroundStore = (): GroundStore => {
  const now: { known: KnownGround[]; coming: ComingGround | null; parts: GroundParts } = { known: [], coming: null, parts: ALL_PARTS };
  const clear = (): void => {
    now.known = [];
    now.coming = null;
  };
  const build = (area: number, tiles: AreaTiles): void => { now.coming = { area, mark: markOf(tiles), next: kindsInSteps(tiles, now.parts) }; };
  return {
    build,
    isBuilding: () => now.coming !== null,
    find: (area) => now.known.find(({ place }) => place.key === area),
    places: () => now.known.map(({ place }) => place),
    keep: (wanted) => {
      if (now.coming && !wanted.includes(now.coming.area)) now.coming = null;
      const rest = now.known.filter(({ place }) => !wanted.includes(place.key)).slice(-KEPT_GROUNDS);
      if (rest.length > 0) now.known = now.known.filter((known) => rest.includes(known) || wanted.includes(known.place.key));
    },
    goOn: () => {
      if (!now.coming) return;
      const { area, mark, next } = now.coming, end = performance.now() + STEP_BUDGET_MS;
      let ground = next();
      while (!ground && performance.now() < end) ground = next();
      if (!ground) return;
      const place = { key: area, home: areaHome(area), ground, version: 0, changed: null };
      now.known = [...now.known.filter((known) => known.place.key !== area), { place, mark }];
      now.coming = null;
    },
    compare: (here, tiles) => {
      if (isMarked(here.mark, tiles)) return [];
      const mark = markOf(tiles), { key, ground, version } = here.place;
      const changed = mark.inks === here.mark.inks ? changedCells(here.mark.words, mark.words, tiles.cols) : 'all';
      if (changed === 'none') return [];
      if (changed === 'all') {
        build(key, tiles);
        return [];
      }
      const stood = spotsOfKind(ground, changed, KIND.tall);
      here.mark = mark;
      here.place = { ...here.place, version: version + 1, changed: patchKinds(ground, tiles, changed) };
      const cut = spotsOfKind(ground, changed, KIND.stub);
      return stood.filter(({ x, y }) => cut.some((spot) => spot.x === x && spot.y === y));
    },
    clear,
    take: (parts) => {
      if (parts.hasGrass !== now.parts.hasGrass || parts.hasStone !== now.parts.hasStone) clear();
      now.parts = parts;
    },
  };
};

export { createGroundStore };
