/* @layer bridge-wasm @kind logic */
import { copyTiles } from '../../land-builder/copy-tiles';
import { samePictures } from '../../land-builder/same-pictures';
import { stillPictures } from '../../land-builder/still-pictures';
import { sameWords } from '../../shadow-casting/live-scene/same-words';
import { growingObjects } from './growing-objects';
import type { KnownSeasonLand, SeasonLandMaker, SeasonLands, SeasonWish } from './season-land.type';

const createSeasonLands = (make: SeasonLandMaker): SeasonLands => {
  const now: { known: readonly KnownSeasonLand[]; isWorking: boolean; round: number } = { known: [], isWorking: false, round: 0 };
  const find = (area: number): KnownSeasonLand | undefined => now.known.find(({ land }) => land.area === area);

  const isStill = ({ words, pictures, project }: KnownSeasonLand, wish: SeasonWish): boolean =>
    project === wish.project && sameWords(words, wish.tiles) && samePictures(pictures, wish.tiles);

  const start = ({ area, tiles, project }: SeasonWish): void => {
    const screen = project.screens[area];
    if (!screen) return;
    const copy = copyTiles(tiles), pictures = stillPictures(tiles), { round } = now;
    const settle = (): void => { now.isWorking = false; };
    now.isWorking = true;
    make({ area, tiles: copy, screen, objects: growingObjects(project.objects) }).then((land) => {
      if (round === now.round) now.known = [...now.known.filter((known) => known.land.area !== area), { land, words: copy.words, pictures, project }];
    }).then(settle, settle);
  };

  return {
    isWorking: () => now.isWorking,
    find: (area) => find(area)?.land ?? null,
    keep: (areas) => { now.known = now.known.filter(({ land }) => areas.includes(land.area)); },
    clear: () => {
      now.known = [];
      now.round += 1;
    },
    of: (wish) => {
      const found = find(wish.area);
      if (!now.isWorking && !(found && isStill(found, wish))) start(wish);
      return found?.land ?? null;
    },
  };
};

export { createSeasonLands };
