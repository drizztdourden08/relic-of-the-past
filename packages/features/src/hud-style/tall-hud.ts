/* @layer shared-features @kind logic */
import type { GameSettings } from '../settings';

type TallHudInput = Pick<GameSettings, 'tallRendering' | 'hudMode' | 'hudEnhancedParts'>;

const tallHud = ({ tallRendering, hudMode, hudEnhancedParts }: TallHudInput): Partial<GameSettings> => {
  if (!tallRendering) return {};
  return {
    ...(hudMode === 'enhanced' ? {} : { hudMode: 'enhanced' as const }),
    ...(hudEnhancedParts.includes('main') ? {} : { hudEnhancedParts: [...hudEnhancedParts, 'main' as const] }),
  };
};

export { tallHud };
