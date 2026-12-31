/* @layer bridge-wasm @kind logic */
import { adoptLand } from './adopt-land';
import { copyTiles } from './copy-tiles';
import { isSameOrder } from './is-same-order';
import { KEPT_LANDS } from './land-builder.constants';
import { landLimits } from './land-limits';
import type { KnownLand, LandBuilder, LandJob, LandMaker } from './land-builder.type';
import { renewedLand } from './renewed-land';
import { samePictures } from './same-pictures';
import { stillPictures } from './still-pictures';

const createLandBuilder = (make: LandMaker, helpers: readonly LandMaker[] = []): LandBuilder => {
  const now: { known: readonly KnownLand[]; working: LandJob | null; waiting: LandJob | null } = { known: [], working: null, waiting: null }, helping = new Map<LandMaker, LandJob>();

  const keep = (land: KnownLand): void => {
    now.known = [...now.known.filter(({ order }) => order.area !== land.order.area), land].slice(-KEPT_LANDS - helpers.length);
  };

  const start = (job: LandJob): void => {
    now.working = job;
    const goOn = (): void => {
      const next = now.waiting;
      now.working = null;
      now.waiting = null;
      if (next) start(next);
    };
    make(job.order).then((built) => { if (built) keep({ ...job, built: adoptLand(job.order, built) }); }).then(goOn, goOn);
  };

  const wanted = (): readonly LandMaker[] => helpers.slice(0, landLimits.helpers);

  const help = (job: LandJob): void => {
    const helper = wanted().find((one) => !helping.has(one));
    if (!helper) return;
    const rest = (): void => { helping.delete(helper); };
    helping.set(helper, job);
    helper(job.order).then((built) => { if (built) keep({ ...job, built: adoptLand(job.order, built) }); }).then(rest, rest);
  };

  return {
    atOnce: () => wanted().length + 1,
    of: ({ isAhead = false, ...order }) => {
      if (!order.project.screens[order.area]) return null;
      const found = now.known.find((land) => isSameOrder(land, order));
      if (found) {
        if (!isAhead) keep(found);
        return found.built;
      }
      if ([...helping.values()].some((job) => isSameOrder(job, order))) return null;
      if (isSameOrder(now.working, order) || isSameOrder(now.waiting, order) || (isAhead && now.working)) return null;
      const job: LandJob = { order: { ...order, tiles: copyTiles(order.tiles) }, pictures: stillPictures(order.tiles) };
      if (now.working && order.beside) help(job);
      else if (now.working) now.waiting = job;
      else start(job);
      return null;
    },
    before: ({ area, project, tiles, beside }) => {
      const land = now.known.find(({ order }) => order.area === area && order.project === project && (order.beside === undefined) === (beside === undefined) && order.tiles.cols === tiles.cols);
      return land && samePictures(land.pictures, tiles) ? { scene: land.built.scene, words: land.order.tiles.words } : null;
    },
    renew: (before, scene, words) => { now.known = now.known.map((land) => (land.built.scene === before ? renewedLand(land, scene, words) : land)); },
  };
};

export { createLandBuilder };
