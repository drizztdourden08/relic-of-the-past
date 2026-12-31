/* @layer bridge-wasm @kind logic */
import { landLimits } from '../../land-builder';
import { copyTiles } from '../../land-builder/copy-tiles';
import { samePictures } from '../../land-builder/same-pictures';
import { stillPictures } from '../../land-builder/still-pictures';
import { sameWords } from '../../shadow-casting/live-scene/same-words';
import type { KnownSeasonLand, SeasonLandMaker, SeasonLands, SeasonOrder } from './season-land.type';

const isStill = ({ order, pictures }: Omit<KnownSeasonLand<unknown>, 'land'>, { tiles, project, hasLeaves, beside, besideCount }: SeasonOrder): boolean =>
  order.project === project && order.hasLeaves === hasLeaves && (order.beside === undefined) === (beside === undefined) && (order.beside?.length ?? 0) >= (besideCount ?? 0) && sameWords(order.tiles.words, tiles) && samePictures(pictures, tiles);

const createSeasonLands = <Land extends { area: number }>(makers: readonly SeasonLandMaker<Land>[]): SeasonLands<Land> => {
  const now: { known: readonly KnownSeasonLand<Land>[]; round: number } = { known: [], round: 0 }, working = new Map<SeasonLandMaker<Land>, number>();
  const most = (): number => Math.min(makers.length, landLimits.helpers + 1);
  const find = (area: number): KnownSeasonLand<Land> | undefined => now.known.find(({ land }) => land.area === area);

  const start = (wanted: SeasonOrder): void => {
    const make = makers.find((one) => !working.has(one));
    if (!make || !wanted.project.screens[wanted.area]) return;
    const order = { ...wanted, tiles: copyTiles(wanted.tiles) }, pictures = stillPictures(wanted.tiles), { round } = now;
    const settle = (): void => { working.delete(make); };
    working.set(make, wanted.area);
    make(order).then((land) => {
      if (land && round === now.round) now.known = [...now.known.filter((known) => known.land.area !== land.area), { land, order, pictures }];
    }).then(settle, settle);
  };

  return {
    isWorking: () => working.size > 0,
    isFull: () => working.size >= most(),
    isAsked: (area) => [...working.values()].includes(area),
    find: (area) => find(area)?.land ?? null,
    holds: (order) => {
      const found = find(order.area);
      return found !== undefined && isStill(found, order);
    },
    keep: (areas) => { now.known = now.known.filter(({ land }) => areas.includes(land.area)); },
    clear: () => {
      now.known = [];
      now.round += 1;
    },
    of: (order) => {
      const found = find(order.area);
      const isFree = order.beside ? working.size < most() && ![...working.values()].includes(order.area) : working.size === 0;
      if (isFree && !(found && isStill(found, order))) start(order);
      return found?.land ?? null;
    },
  };
};

export { createSeasonLands };
