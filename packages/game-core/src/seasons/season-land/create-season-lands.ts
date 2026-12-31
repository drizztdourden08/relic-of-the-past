/* @layer bridge-wasm @kind logic */
import { copyTiles } from '../../land-builder/copy-tiles';
import { samePictures } from '../../land-builder/same-pictures';
import { stillPictures } from '../../land-builder/still-pictures';
import { sameWords } from '../../shadow-casting/live-scene/same-words';
import type { KnownSeasonLand, SeasonLandMaker, SeasonLands, SeasonOrder } from './season-land.type';

const isStill = ({ order, pictures }: Omit<KnownSeasonLand<unknown>, 'land'>, { tiles, project, hasLeaves, beside }: SeasonOrder): boolean =>
  order.project === project && order.hasLeaves === hasLeaves && (order.beside === undefined) === (beside === undefined) && sameWords(order.tiles.words, tiles) && samePictures(pictures, tiles);

const createSeasonLands = <Land extends { area: number }>(make: SeasonLandMaker<Land>): SeasonLands<Land> => {
  const now: { known: readonly KnownSeasonLand<Land>[]; isWorking: boolean; round: number } = { known: [], isWorking: false, round: 0 };
  const find = (area: number): KnownSeasonLand<Land> | undefined => now.known.find(({ land }) => land.area === area);

  const start = (wanted: SeasonOrder): void => {
    if (!wanted.project.screens[wanted.area]) return;
    const order = { ...wanted, tiles: copyTiles(wanted.tiles) }, pictures = stillPictures(wanted.tiles), { round } = now;
    const settle = (): void => { now.isWorking = false; };
    now.isWorking = true;
    make(order).then((land) => {
      if (land && round === now.round) now.known = [...now.known.filter((known) => known.land.area !== land.area), { land, order, pictures }];
    }).then(settle, settle);
  };

  return {
    isWorking: () => now.isWorking,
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
      if (!now.isWorking && !(found && isStill(found, order))) start(order);
      return found?.land ?? null;
    },
  };
};

export { createSeasonLands };
