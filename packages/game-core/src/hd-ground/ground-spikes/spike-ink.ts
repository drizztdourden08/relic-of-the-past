/* @layer bridge-wasm @kind logic */
import { ATTRIBUTE_MASK, BLOCK_ATTRIBUTE, BLOCK_FOOT_TILE, BLOCK_INK, BLOCK_TOP_TILE, FIELD_ATTRIBUTE, FIELD_INK, FIELD_TILE, MIRROR_BIT, TILE_MASK } from './ground-spikes.constants';

const blockInk = (word: number): number => {
  const tile = word & TILE_MASK, side = word & MIRROR_BIT ? 1 : 0;
  if (tile === BLOCK_TOP_TILE) return BLOCK_INK + side;
  return tile === BLOCK_FOOT_TILE ? BLOCK_INK + 2 + side : 0;
};

const spikeInk = (word: number, attributes: Uint8Array): number => {
  const attribute = attributes[word & ATTRIBUTE_MASK] ?? 0;
  if (attribute === BLOCK_ATTRIBUTE) return blockInk(word);
  return attribute === FIELD_ATTRIBUTE && (word & TILE_MASK) === FIELD_TILE ? FIELD_INK : 0;
};

export { spikeInk };
