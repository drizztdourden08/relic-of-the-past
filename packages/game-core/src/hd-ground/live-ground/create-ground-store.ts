/* @layer bridge-wasm @kind logic */
import { kindsInSteps, patchKinds } from '../ground-kinds';
import type { GroundParts } from '../ground-surfaces';
import { roomInSteps } from '../room-floors';
import { changedCells } from './changed-cells';
import { ALL_PARTS, KEPT_GROUNDS, STEP_BUDGET_MS } from './live-ground.constants';
import type { BuildLand, ComingGround, GroundStore, KnownGround } from './live-ground.type';
import { markOf } from './mark-of';

const createGroundStore = (): GroundStore => {
  const now: { known: KnownGround[]; coming: ComingGround | null; parts: GroundParts } = { known: [], coming: null, parts: ALL_PARTS };
  const clear = (): void => {
    now.known = [];
    now.coming = null;
  };
  const build = ({ tiles, ...land }: BuildLand): void => {
    now.coming = { land, mark: markOf(tiles, land.isRoom), next: land.isRoom ? roomInSteps(tiles, now.parts) : kindsInSteps(tiles, now.parts) };
  };
  return {
    build,
    isBuilding: () => now.coming !== null,
    find: (area) => now.known.find(({ place }) => place.key === area),
    places: () => now.known.map(({ place }) => place),
    keep: (wanted) => {
      if (now.coming && !wanted.includes(now.coming.land.key)) now.coming = null;
      const rest = now.known.filter(({ place }) => !wanted.includes(place.key)).slice(-KEPT_GROUNDS);
      if (rest.length > 0) now.known = now.known.filter((known) => rest.includes(known) || wanted.includes(known.place.key));
    },
    goOn: () => {
      if (!now.coming) return;
      const { land: { key, home }, mark, next } = now.coming, end = performance.now() + STEP_BUDGET_MS;
      let ground = next();
      while (!ground && performance.now() < end) ground = next();
      if (!ground) return;
      const place = { key, home, ground, version: 0, changed: null };
      now.known = [...now.known.filter((known) => known.place.key !== key), { place, mark }];
      now.coming = null;
    },
    compare: (here, land) => {
      const { tiles, isRoom } = land, mark = markOf(tiles, isRoom), { ground, version } = here.place;
      const changed = mark.inks === here.mark.inks ? changedCells(here.mark.words, mark.words, tiles.cols) : 'all';
      if (changed === 'none') return;
      if (changed === 'all' || isRoom) {
        build(land);
        return;
      }
      here.mark = mark;
      here.place = { ...here.place, version: version + 1, changed: patchKinds(ground, tiles, changed) };
    },
    clear,
    take: (parts) => {
      if (parts.hasGrass !== now.parts.hasGrass || parts.hasStone !== now.parts.hasStone) clear();
      now.parts = parts;
    },
  };
};

export { createGroundStore };
