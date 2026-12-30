/* @layer bridge-wasm @kind logic */
import { copyTiles } from '../../land-builder/copy-tiles';
import { samePictures } from '../../land-builder/same-pictures';
import { stillPictures } from '../../land-builder/still-pictures';
import { sameWords } from '../../shadow-casting/live-scene/same-words';
import type { CoverKind } from '../snow-land';
import type { KnownSnowLand, SnowLandMaker, SnowLands, SnowWish } from './snow-lands.type';

const createSnowLands = (make: SnowLandMaker): SnowLands => {
  const now: { known: readonly KnownSnowLand[]; isWorking: boolean; round: number } = { known: [], isWorking: false, round: 0 };
  const find = (area: number, cover: CoverKind): KnownSnowLand | undefined => now.known.find(({ land }) => land.area === area && land.cover === cover);

  const isStill = ({ words, pictures, project }: KnownSnowLand, wish: SnowWish): boolean =>
    project === wish.project && sameWords(words, wish.tiles) && samePictures(pictures, wish.tiles);

  const start = ({ area, tiles, project, cover }: SnowWish): void => {
    const screen = project.screens[area];
    if (!screen) return;
    const copy = copyTiles(tiles), pictures = stillPictures(tiles), { round } = now;
    const settle = (): void => { now.isWorking = false; };
    now.isWorking = true;
    make({ area, tiles: copy, screen, project, cover }).then((land) => {
      if (round === now.round) now.known = [...now.known.filter((known) => known.land.area !== area), { land, words: copy.words, pictures, project }];
    }).then(settle, settle);
  };

  return {
    isWorking: () => now.isWorking,
    find: (area, cover) => find(area, cover)?.land ?? null,
    keep: (areas) => { now.known = now.known.filter(({ land }) => areas.includes(land.area)); },
    clear: () => {
      now.known = [];
      now.round += 1;
    },
    look: (wish) => {
      const found = find(wish.area, wish.cover);
      if (!now.isWorking && !(found && isStill(found, wish))) start(wish);
    },
  };
};

export { createSnowLands };
