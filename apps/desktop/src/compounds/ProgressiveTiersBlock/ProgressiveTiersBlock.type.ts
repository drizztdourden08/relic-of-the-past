/* @layer renderer-components @kind types */
import type { OptionValue, ProgressiveModeSetting, ProgressiveSetting } from '@rotp/randomizer';

interface ProgressiveTiersBlockProps {
  setting: ProgressiveSetting;
  modes: ProgressiveModeSetting;
  values?: Readonly<Record<string, OptionValue>>;
  spritesAvailable?: boolean;
  onChange?: (next: ProgressiveSetting) => void;
  onModesChange?: (next: ProgressiveModeSetting) => void;
}

export type { ProgressiveTiersBlockProps };
