/* @layer packages @kind logic */
import type { RgbaPicture } from '@rotp/packs';
import type { ColourNumbers } from './colour-numbers.type';
import { colourWord } from './colour-word';
import { ALPHA_SEEN } from './mod-people.constants';

const colourNumbers = ({ width, rgba }: RgbaPicture): ColourNumbers => {
  const colours: number[] = [];
  const numberAt = (x: number, y: number): number => {
    const at = (y * width + x) * 4;
    if ((rgba[at + 3] ?? 0) < ALPHA_SEEN) return 0;
    const word = colourWord(rgba[at] ?? 0, rgba[at + 1] ?? 0, rgba[at + 2] ?? 0);
    const known = colours.indexOf(word);
    return known < 0 ? colours.push(word) : known + 1;
  };
  return { colours, numberAt };
};

export { colourNumbers };
