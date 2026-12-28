/* @layer shared-features @kind types */
import type { GameSettings } from '../settings';

type TallHudInput = Pick<GameSettings, 'tallRendering' | 'hudMode' | 'hudEnhancedParts'>;

export type { TallHudInput };
