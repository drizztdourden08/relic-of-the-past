/* @layer shared-storage @kind logic */
import { ICON_WORDS } from '@rotp/game-core';
import { SPRITE_DEFINITIONS } from '@rotp/game-data';
import { HUD_TILES_METHOD } from './item-art.constants';

const hudWordsOf = (file: string): number[] | null => {
  const extract = SPRITE_DEFINITIONS.find((definition) => definition.file === file)?.extract;
  if (typeof extract !== 'object' || extract === null || !('method' in extract) || !('tiles' in extract)) return null;
  const { method, tiles } = extract;
  if (method !== HUD_TILES_METHOD || !Array.isArray(tiles) || tiles.length !== ICON_WORDS) return null;
  return tiles.map(Number);
};

export { hudWordsOf };
