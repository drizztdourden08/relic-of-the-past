/* @layer bridge-wasm @kind logic */
import { isCliffAttribute, isStandingAttribute } from '../../shadow-casting/area-tiles';
import { ATTRIBUTE_MASK } from '../../shadow-casting/area-tiles/area-tiles.constants';
import { DEEP, DEEP_ATTRIBUTE, SHALLOW } from './water-ground.constants';
import type { WaterGround } from './water-ground.type';
import { wetCells } from './wet-cells';

const cellFacts = (words: Uint16Array, attributes: Uint8Array): Pick<WaterGround, 'depths' | 'solid' | 'heights'> => {
  const natureOf = (word: number): number => attributes[word & ATTRIBUTE_MASK] ?? 0;
  const wet = wetCells(words, attributes);
  return {
    heights: null,
    depths: Uint8Array.from(words, (word, at) => (wet[at] ? (natureOf(word) === DEEP_ATTRIBUTE ? DEEP : SHALLOW) : 0)),
    solid: Uint8Array.from(words, (word) => (isCliffAttribute(natureOf(word)) || isStandingAttribute(natureOf(word)) ? 1 : 0)),
  };
};

export { cellFacts };
