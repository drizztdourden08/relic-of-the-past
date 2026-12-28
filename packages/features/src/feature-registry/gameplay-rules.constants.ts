/* @layer shared @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { FeatureDef } from '../feature.type';

const GAMEPLAY_RULE_FEATURES: FeatureDef[] = [
  {
    id: 'wallmastersStayDefeated',
    label: msg('features:feature.wallmastersStayDefeated.label'),
    description:
      "Once a ceiling hand (sprite 0x90) is defeated, the room's spawner overlords are retired until the room is loaded again. A hand that climbs back up, or one that carries the player off, is no defeat and leaves the spawners alone. Keeps no state of its own: the retired spawner is the game's overlord table.",
    userMessage: msg('features:feature.wallmastersStayDefeated.message'),
    group: 'Quality of life',
    kind: 'features0-bit',
    origin: 'relic',
    flag: 'kFeatures4_WallmastersStayDefeated',
    word: 4,
    bit: 16384,
    default: false,
    requires: [],
    affectsVanillaParity: true,
    live: true,
  },
  {
    id: 'clearOldRoomEnemies',
    label: msg('features:feature.clearOldRoomEnemies.label'),
    description:
      'A room change replaces the enemy sheets in video memory while the view moves, and the enemies of the room being left stay on screen meanwhile. With this on they are not kept when a sheet is about to change; a change that brings the same sheets keeps them, as the game does. Every indoor room change goes through the same reset, so doors, stairs, holes and warps are all covered. Keeps no state of its own.',
    userMessage: msg('features:feature.clearOldRoomEnemies.message'),
    group: 'Quality of life',
    kind: 'features0-bit',
    origin: 'relic',
    flag: 'kFeatures4_ClearOldRoomEnemies',
    word: 4,
    bit: 524288,
    default: false,
    requires: [],
    affectsVanillaParity: true,
    live: true,
  },
  {
    id: 'walkSpeed',
    label: msg('features:feature.walkSpeed.label'),
    description:
      "Scales the velocity of the player's own walking by 1.5 or 2 (a two-bit field: 0 is the game as shipped). Applies on foot in normal play with a direction held, also while carrying and in tall grass or shallow water. The dash, swimming, ice, stairs, pit edges, door frames, platforms and scripted walks keep their own pace. The entry is requested when the `walkSpeed` setting is above 1; `bit` is the field's mask.",
    userMessage: msg('features:feature.walkSpeed.message'),
    group: 'Quality of life',
    kind: 'features0-bit',
    origin: 'relic',
    flag: 'kFeatures4_WalkSpeedMask',
    word: 4,
    bit: 98304,
    default: false,
    requires: [],
    affectsVanillaParity: true,
    live: true,
  },
];

export { GAMEPLAY_RULE_FEATURES };
