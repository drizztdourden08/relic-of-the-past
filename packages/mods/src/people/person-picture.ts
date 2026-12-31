/* @layer packages @kind logic */
import type { RgbaPicture } from '@rotp/packs';
import { colourNumbers } from './colour-numbers';
import type { PersonFile, PersonPicture, PersonTile } from './mod-person.type';
import { FRAMES_ACROSS, PERSON_WIDTH, TILE_PIXELS, TILES_ACROSS, WAY_CODES, WAYS_IN_FILE } from './mod-people.constants';
import { tileBytes } from './tile-bytes';

const personPicture = (picture: RgbaPicture, { height, turns, frames }: PersonFile): PersonPicture => {
  const { colours, numberAt } = colourNumbers(picture);
  const rows = height / TILE_PIXELS;
  const ways = turns ? WAYS_IN_FILE.map((way) => WAY_CODES[way]) : [0];
  const tiles = ways.flatMap((way, row) => Array.from({ length: frames }, (_, step) => step).flatMap((step): PersonTile[] => {
    const frame = way * frames + step;
    const first = Math.floor(frame / FRAMES_ACROSS) * rows * TILES_ACROSS + (frame % FRAMES_ACROSS) * 2;
    return Array.from({ length: rows * 2 }, (_, index) => {
      const across = index % 2, down = index >> 1;
      const left = step * PERSON_WIDTH + across * TILE_PIXELS, top = row * height + down * TILE_PIXELS;
      return { tile: first + down * TILES_ACROSS + across, pixels: tileBytes((x, y) => numberAt(left + x, top + y)) };
    });
  }));
  return { colours, tiles };
};

export { personPicture };
