/* @layer renderer-lib @kind logic */
import { wasmGetViewportInfo } from '@rotp/game-core';
import type { GameSettings } from '@rotp/features';

const hasImprovements = ({ vanillaSafe, postProcessingShadows, hdWater, hdWeather, overworldEdgeEffect }: GameSettings): boolean => {
  if (vanillaSafe) return false;
  const viewport = wasmGetViewportInfo();
  const isWide = viewport !== null && viewport.extraLeftRight + viewport.extraTopBottom > 0;
  return postProcessingShadows || hdWater || hdWeather || (overworldEdgeEffect && isWide);
};

export { hasImprovements };
