/* @layer packages @kind logic */
import type { RgbaPicture } from '@rotp/packs';
import { colourNumbers } from './colour-numbers';
import type { ColourNumbers } from './colour-numbers.type';
import type { PersonFile, PersonPicture, PersonTile } from './mod-person.type';
import { FRAMES_ACROSS, PERSON_WIDTH, TILE_PIXELS, TILES_ACROSS, WAY_CODES, WAYS_IN_FILE } from './mod-people.constants';
import { tileBytes } from './tile-bytes';

const frameTiles = (numberAt: ColourNumbers['numberAt'], frame: number, { left, top, rows }: { left: number; top: number; rows: number }): PersonTile[] => {
  const first = Math.floor(frame / FRAMES_ACROSS) * rows * TILES_ACROSS + (frame % FRAMES_ACROSS) * 2;
  return Array.from({ length: rows * 2 }, (_, index) => {
    const across = index % 2, down = index >> 1;
    const x0 = left + across * TILE_PIXELS, y0 = top + down * TILE_PIXELS;
    return { tile: first + down * TILES_ACROSS + across, pixels: tileBytes((x, y) => numberAt(x0 + x, y0 + y)) };
  });
};

const personPicture = (picture: RgbaPicture, { height, turns, frames }: PersonFile): PersonPicture => {
  const { colours, numberAt } = colourNumbers(picture);
  const steps = Array.from({ length: frames }, (_, step) => step);
  const ways = turns ? WAYS_IN_FILE.map((way) => WAY_CODES[way]) : [0];
  const tiles = ways.flatMap((way, row) =>
    steps.flatMap((step) => frameTiles(numberAt, way * frames + step, { left: step * PERSON_WIDTH, top: row * height, rows: height / TILE_PIXELS })));
  return { colours, tiles };
};

export { personPicture };
