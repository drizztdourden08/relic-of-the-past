/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { FIND } from '../finds';
import type { SettingChoice, SettingShares } from '../setting-pattern';

const BUSH_CONTENTS: readonly SettingChoice[] = [
  FIND.rupee, FIND.blueRupee, FIND.heart, FIND.magic, FIND.bomb, FIND.arrows, FIND.fairy, FIND.bee, FIND.enemy, FIND.nothing,
];

const BUSH_ENEMIES: readonly SettingChoice[] = [
  { value: 'crab', label: msg('randomizer-world:block.bushes.enemy.crab') },
  { value: 'soldier', label: msg('randomizer-world:block.bushes.enemy.soldier') },
  { value: 'spear-soldier', label: msg('randomizer-world:block.bushes.enemy.spear-soldier') },
  { value: 'skull', label: msg('randomizer-world:block.bushes.enemy.skull') },
  { value: 'cucco', label: msg('randomizer-world:block.bushes.enemy.cucco') },
];

const START_SHARES: SettingShares = {
  'rupee': 20, 'blue-rupee': 5, 'heart': 15, 'magic': 10, 'bomb': 5, 'arrows': 5, 'fairy': 2, 'bee': 3, 'enemy': 10, 'nothing': 25,
};

export { BUSH_CONTENTS, BUSH_ENEMIES, START_SHARES };
