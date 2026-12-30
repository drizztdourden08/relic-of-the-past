/* @layer bridge-wasm @kind logic */
import { isCliffAttribute, isStandingAttribute } from '../../shadow-casting/area-tiles';
import { ATTRIBUTE_MASK } from '../../shadow-casting/area-tiles/area-tiles.constants';
import { DEEP, DEEP_ATTRIBUTE, SHALLOW } from './water-ground.constants';
import { fallFeet } from './fall-feet';
import { smallThings } from './small-things';
import type { CellFacts } from './water-ground.type';
import { wetCells } from './wet-cells';

const depthOf = (nature: number, isWet: boolean): number => {
  if (!isWet) return 0;
  return nature === DEEP_ATTRIBUTE ? DEEP : SHALLOW;
};

const cellFacts = (words: Uint16Array, attributes: Uint8Array, natures: Uint8Array, cols: number): CellFacts => {
  const natureOf = (word: number): number => attributes[word & ATTRIBUTE_MASK] ?? 0;
  const wet = wetCells(words, attributes);
  const depths = Uint8Array.from(words, (word, at) => depthOf(natureOf(word), wet[at] === true));
  return {
    heights: null, depths, natures, things: smallThings(depths, cols), feet: fallFeet({ words, natures, cols, depths }),
    solid: Uint8Array.from(words, (word) => (isCliffAttribute(natureOf(word)) || isStandingAttribute(natureOf(word)) ? 1 : 0)),
  };
};

export { cellFacts };
