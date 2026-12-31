/* @layer packages @kind logic */
import type { RgbaPicture } from '@rotp/packs';
import { colourWord } from './colour-word';
import type { PersonFile, PersonPicture, PersonTile } from './mod-person.type';
import { ALPHA_SEEN, FRAMES_ACROSS, PERSON_WIDTH, TILE_PIXELS, TILES_ACROSS, WAY_CODES, WAYS_IN_FILE } from './mod-people.constants';
import { tileBytes } from './tile-bytes';

const personPicture = ({ width, rgba }: RgbaPicture, { height, turns, frames }: PersonFile): PersonPicture => {
  const colours: number[] = [];
  const numberAt = (x: number, y: number): number => {
    const at = (y * width + x) * 4;
    if ((rgba[at + 3] ?? 0) < ALPHA_SEEN) return 0;
    const word = colourWord(rgba[at] ?? 0, rgba[at + 1] ?? 0, rgba[at + 2] ?? 0);
    const known = colours.indexOf(word);
    return known < 0 ? colours.push(word) : known + 1;
  };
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
