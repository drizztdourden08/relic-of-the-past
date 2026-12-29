/* @layer bridge-wasm @kind logic */
import { FLYING_TILE_PATTERNS } from '@rotp/features';
import type { FlyingTilesSettings } from '@rotp/features';

const allowedFlyingTiles = ({ flyingTiles, flyingTileFavorites }: FlyingTilesSettings): number => {
  const allowed = (id: string): boolean => {
    if (flyingTiles === 'surprise') return true;
    if (flyingTiles === 'favorites') return flyingTileFavorites.some((favorite) => favorite === id);
    return flyingTiles === id;
  };
  return FLYING_TILE_PATTERNS.reduce((mask, { id }, index) => (allowed(id) ? mask | (1 << index) : mask), 0);
};

export { allowedFlyingTiles };
