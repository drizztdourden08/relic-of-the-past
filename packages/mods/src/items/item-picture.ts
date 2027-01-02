/* @layer packages @kind logic */
import type { RgbaPicture } from '@rotp/packs';
import { colourNumbers } from '../people/colour-numbers';
import type { PersonPicture } from '../people/mod-person.type';
import { tileBytes } from '../people/tile-bytes';
import { QUARTERS } from './mod-items.constants';

const itemPicture = (picture: RgbaPicture): PersonPicture => {
  const { colours, numberAt } = colourNumbers(picture);
  const tiles = QUARTERS.map(([left, top], tile) => ({ tile, pixels: tileBytes((x, y) => numberAt(left + x, top + y)) }));
  return { colours, tiles };
};

export { itemPicture };
