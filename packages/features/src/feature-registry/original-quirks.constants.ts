/* @layer shared @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { FeatureDef } from '../feature.type';

const ORIGINAL_QUIRK_ROWS: readonly Pick<FeatureDef, 'id' | 'label' | 'userMessage' | 'description'>[] = [
  {
    id: 'japaneseBehaviour',
    label: msg('settings-gameplay:japanese-behaviour.label'),
    userMessage: msg('settings-gameplay:japanese-behaviour.description'),
    description: 'Master switch: asks for every switch below at once (kRam_OriginalQuirks, core/game-hooks/original_quirks.h). The differences in the map, room and damage data of the first Japanese version are not part of it: the game runs on US data.',
  },
  {
    id: 'jaDashItems',
    label: msg('settings-gameplay:ja-dash-items.label'),
    userMessage: msg('settings-gameplay:ja-dash-items.description'),
    description: 'A starting dash does not stop the item button and the sword of the same frame (player.c, PlayerHandler_00_Ground_3). The later cartridges test for the starting dash there.',
  },
  {
    id: 'jaSwimAnyone',
    label: msg('settings-gameplay:ja-swim-anyone.label'),
    userMessage: msg('settings-gameplay:ja-swim-anyone.description'),
    description: 'The swimming state does not test for the Flippers (player.c, PlayerHandler_04_Swimming), so only the end of the splash does.',
  },
  {
    id: 'jaMirrorBlocks',
    label: msg('settings-gameplay:ja-mirror-blocks.label'),
    userMessage: msg('settings-gameplay:ja-mirror-blocks.description'),
    description: 'The mirror clears the two slots of the sliding blocks whether or not it works (player.c, DoSwordInteractionWithTiles_Mirror).',
  },
  {
    id: 'jaSuperBunny',
    label: msg('settings-gameplay:ja-super-bunny.label'),
    userMessage: msg('settings-gameplay:ja-super-bunny.description'),
    description: 'The bunny test of an entrance reads the low byte of the background scroll at 0xE0 instead of the bunny flag at 0x2E0 (dungeon.c, Link_CheckBunnyStatus).',
  },
  {
    id: 'jaScreenEdges',
    label: msg('settings-gameplay:ja-screen-edges.label'),
    userMessage: msg('settings-gameplay:ja-screen-edges.description'),
    description: 'A change of overworld screen counts the submodule up instead of setting it to 1 (overworld.c, OverworldHandleTransitions).',
  },
  {
    id: 'jaFallTouch',
    label: msg('settings-gameplay:ja-fall-touch.label'),
    userMessage: msg('settings-gameplay:ja-fall-touch.description'),
    description: 'The fall into a pit does not hold up the flag that keeps sprites from touching the player (player.c, LinkState_Pits).',
  },
  {
    id: 'jaBombRecoil',
    label: msg('settings-gameplay:ja-bomb-recoil.label'),
    userMessage: msg('settings-gameplay:ja-bomb-recoil.description'),
    description: 'The direction of a blast uses the height of the sprite in slot 0 instead of 0 (ancilla.c, Bomb_ProjectSpeedTowardsPlayer).',
  },
];

const ORIGINAL_QUIRK_FEATURES: FeatureDef[] = ORIGINAL_QUIRK_ROWS.map((row) => ({
  ...row,
  group: 'Original quirks',
  kind: 'host-event',
  origin: 'relic',
  default: false,
  requires: [],
  affectsVanillaParity: true,
  live: true,
}));

export { ORIGINAL_QUIRK_FEATURES };
