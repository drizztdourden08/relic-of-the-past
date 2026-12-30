/* @layer bridge-wasm @kind logic */
import { adoptLand } from './adopt-land';
import { copyTiles } from './copy-tiles';
import { isSameOrder } from './is-same-order';
import { KEPT_LANDS } from './land-builder.constants';
import type { KnownLand, LandBuilder, LandMaker, LandOrder } from './land-builder.type';
import { renewedLand } from './renewed-land';

const createLandBuilder = (make: LandMaker): LandBuilder => {
  const now: { known: readonly KnownLand[]; working: LandOrder | null; waiting: LandOrder | null } = { known: [], working: null, waiting: null };

  const keep = (land: KnownLand): void => {
    now.known = [...now.known.filter(({ order }) => order.area !== land.order.area), land].slice(-KEPT_LANDS);
  };

  const start = (order: LandOrder): void => {
    now.working = order;
    const goOn = (): void => {
      const next = now.waiting;
      now.working = null;
      now.waiting = null;
      if (next) start(next);
    };
    make(order).then((built) => { if (built) keep({ order, built: adoptLand(order, built) }); }).then(goOn, goOn);
  };

  return {
    of: ({ isAhead = false, ...order }) => {
      if (!order.project.screens[order.area]) return null;
      const found = now.known.find((land) => isSameOrder(land.order, order));
      if (found) {
        if (!isAhead) keep(found);
        return found.built;
      }
      if (isSameOrder(now.working, order) || isSameOrder(now.waiting, order) || (isAhead && now.working)) return null;
      const copied = { ...order, tiles: copyTiles(order.tiles) };
      if (now.working) now.waiting = copied;
      else start(copied);
      return null;
    },
    renew: (before, scene, words) => { now.known = now.known.map((land) => (land.built.scene === before ? renewedLand(land, scene, words) : land)); },
  };
};

export { createLandBuilder };
