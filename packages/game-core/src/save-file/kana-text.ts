/* @layer bridge-wasm @kind logic */
import { glyphToChar } from '@rotp/asset-extraction';
import { KANA_TILE_MASK } from './offline-player-name.constants';

const kanaText = (word: number): string => {
  const tile = word & KANA_TILE_MASK;
  return glyphToChar(((tile >> 1) & 0xf0) | (tile & 0xf));
};

export { kanaText };
