/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { SettingChoice, SettingShares } from '../setting-pattern';

const BUSH_CONTENTS: readonly SettingChoice[] = [
  { value: 'rupee', label: msg('randomizer-world:block.bushes.content.rupee') },
  { value: 'blue-rupee', label: msg('randomizer-world:block.bushes.content.blue-rupee') },
  { value: 'heart', label: msg('randomizer-world:block.bushes.content.heart') },
  { value: 'magic', label: msg('randomizer-world:block.bushes.content.magic') },
  { value: 'bomb', label: msg('randomizer-world:block.bushes.content.bomb') },
  { value: 'arrows', label: msg('randomizer-world:block.bushes.content.arrows') },
  { value: 'fairy', label: msg('randomizer-world:block.bushes.content.fairy') },
  { value: 'bee', label: msg('randomizer-world:block.bushes.content.bee') },
  { value: 'enemy', label: msg('randomizer-world:block.bushes.content.enemy') },
  { value: 'nothing', label: msg('randomizer-world:block.bushes.content.nothing') },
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
