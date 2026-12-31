/* @layer renderer-lib @kind types */
import type { GameSettings } from '@rotp/features';

type PalaceSettings = Pick<GameSettings, 'extraDungeon' | 'vanillaSafe'>;

interface PalaceHere {
  hasFiles: boolean;
  isOn: boolean;
  isVanillaSafe: boolean;
}

export type { PalaceHere, PalaceSettings };
