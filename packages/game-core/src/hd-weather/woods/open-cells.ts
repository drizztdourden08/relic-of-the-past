/* @layer bridge-wasm @kind logic */
import { isCliffAttribute, isStandingAttribute } from '../../shadow-casting/area-tiles';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { ATTRIBUTE_MASK } from '../../shadow-casting/area-tiles/area-tiles.constants';
import { OVER_LINK } from './woods.constants';

const openCells = ({ cols, rows, stride, words, attributes }: AreaTiles): Uint8Array => Uint8Array.from({ length: cols * rows }, (_, cell) => {
  const word = words[Math.floor(cell / cols) * stride + (cell % cols)] ?? 0, attribute = attributes[word & ATTRIBUTE_MASK] ?? 0;
  return (word & OVER_LINK) !== 0 || isCliffAttribute(attribute) || isStandingAttribute(attribute) ? 0 : 1;
});

export { openCells };
