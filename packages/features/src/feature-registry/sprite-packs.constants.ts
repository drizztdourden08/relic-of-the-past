/* @layer shared @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { FeatureDef } from '../feature.type';

const SPRITE_PACK_FEATURES: FeatureDef[] = [
  {
    id: 'spriteReplacement',
    label: msg('features:feature.spriteReplacement.label'),
    description:
      "Draws the sprites a sprite pack replaces with the pack's own cells and colors, its items on the HUD layer too (bit 31), and the doorways a pack changes with the other door type (bit 30). Picture only: the sprite slots, the video memory the game keeps and the room it walks on stay as they are, and nothing reaches the save. The two tables come from the packs of the profile and are not sent while this is off. `bit` is the mask of both bits.",
    userMessage: msg('features:feature.spriteReplacement.message'),
    group: 'Display / Aspect',
    kind: 'features0-bit',
    origin: 'relic',
    flag: 'kSpriteReplace_Gate',
    word: 4,
    bit: 3221225472,
    default: false,
    requires: [],
    affectsVanillaParity: true,
    live: true,
  },
];

export { SPRITE_PACK_FEATURES };
