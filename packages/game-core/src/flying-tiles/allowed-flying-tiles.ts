/* @layer bridge-wasm @kind logic */
import { FLYING_TILE_DESIGNS } from '@rotp/features';
import type { FlyingTilesSettings } from '@rotp/features';

const allowedFlyingTiles = ({ flyingTilesMode, flyingTileDesign, flyingTileSet }: FlyingTilesSettings): number => {
  const allowed = (id: string): boolean => {
    if (flyingTilesMode === 'random') return true;
    if (flyingTilesMode === 'set') return flyingTileSet.some((chosen) => chosen === id);
    return flyingTilesMode === 'one' && flyingTileDesign === id;
  };
  return FLYING_TILE_DESIGNS.reduce((mask, { id }, index) => (allowed(id) ? mask | (1 << index) : mask), 0);
};

export { allowedFlyingTiles };
