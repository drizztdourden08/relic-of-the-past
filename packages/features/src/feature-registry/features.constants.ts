/* @layer shared @kind data */
import type { FeatureDef } from '../feature.type';
import { BUNDLE_FIXES } from '../bundle-fixes.constants';
import { AUDIO_FEATURES } from './audio.constants';
import { BUG_FIXES_FEATURES } from './bug-fixes.constants';
import { CUT_CONTENT_FEATURES } from './cut-content.constants';
import { DEV_FEATURES } from './dev.constants';
import { DIALOG_LANGUAGE_FEATURES } from './dialog-language.constants';
import { LANGUAGE_GRAPHICS_FEATURES } from './language-graphics.constants';
import { DISPLAY_FEATURES } from './display.constants';
import { FLUID_WORLD_FEATURES } from './fluid-world.constants';
import { GAMEPLAY_FEATURES } from './gameplay.constants';
import { GAMEPLAY_RULE_FEATURES } from './gameplay-rules.constants';
import { HOST_QUERY_FEATURES } from './host-query.constants';
import { INPUT_FEATURES } from './input.constants';
import { ORIGINAL_QUIRK_FEATURES } from './original-quirks.constants';
import { REWARD_RULE_FEATURES } from './reward-rules.constants';
import { SPRITE_PACK_FEATURES } from './sprite-packs.constants';

const FEATURES: FeatureDef[] = [
  ...DISPLAY_FEATURES,
  ...SPRITE_PACK_FEATURES,
  ...AUDIO_FEATURES,
  ...INPUT_FEATURES,
  ...GAMEPLAY_FEATURES,
  ...GAMEPLAY_RULE_FEATURES,
  ...REWARD_RULE_FEATURES,
  ...FLUID_WORLD_FEATURES,
  ...CUT_CONTENT_FEATURES,
  ...DIALOG_LANGUAGE_FEATURES,
  ...LANGUAGE_GRAPHICS_FEATURES,
  ...BUG_FIXES_FEATURES,
  ...ORIGINAL_QUIRK_FEATURES,
  ...DEV_FEATURES,
  ...HOST_QUERY_FEATURES,
  ...BUNDLE_FIXES,
];

export { FEATURES };
