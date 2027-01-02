/* @layer bridge-wasm @kind logic */
import { spotsOfKind } from '../ground-cuts';
import { KIND, kindsInSteps, patchKinds } from '../ground-kinds';
import type { GroundParts } from '../ground-surfaces';
import { roomInSteps } from '../room-floors';
import { changedCells } from './changed-cells';
import { inksOf } from './inks-of';
import { isMarked } from './is-marked';
import { ALL_PARTS, KEPT_GROUNDS, PART_NAMES, STEP_BUDGET_MS } from './live-ground.constants';
import type { BuildLand, ComingGround, GroundStore, KnownGround } from './live-ground.type';
import { markOf } from './mark-of';
import { movesBlocksOnly } from './moves-blocks-only';
import { patchRoomBlocks } from './patch-room-blocks';

const isOtherParts = (one: GroundParts, other: GroundParts): boolean => PART_NAMES.some((name) => one[name] !== other[name]);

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
    goOn: (budgetMs = STEP_BUDGET_MS) => {
      if (!now.coming) return;
      const { land: { key, home }, mark, next } = now.coming, end = performance.now() + budgetMs;
      let ground = next();
      while (!ground && performance.now() < end) ground = next();
      if (!ground) return;
      const place = { key, home, ground, version: 0, changed: null };
      now.known = [...now.known.filter((known) => known.place.key !== key), { place, mark }];
      now.coming = null;
    },
    compare: (here, land) => {
      const { tiles, isRoom } = land, { ground, version } = here.place;
      if (isRoom) {
        const inks = inksOf(tiles);
        if (movesBlocksOnly(ground, here.mark, { words: tiles.words, inks })) return [];
        const changed = inks === here.mark.inks && patchRoomBlocks(ground, here.mark.words, tiles.words);
        if (changed) here.place = { ...here.place, version: version + 1, changed };
        else build(land);
        return [];
      }
      if (isMarked(here.mark, tiles)) return [];
      const mark = markOf(tiles, isRoom);
      const changed = mark.inks === here.mark.inks ? changedCells(here.mark.words, mark.words, tiles.cols) : 'all';
      if (changed === 'none') return [];
      if (changed === 'all') {
        build(land);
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
      if (isOtherParts(parts, now.parts)) clear();
      now.parts = parts;
    },
  };
};

export { createGroundStore };
