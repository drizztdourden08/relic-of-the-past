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
];

export { GAMEPLAY_RULE_FEATURES };
