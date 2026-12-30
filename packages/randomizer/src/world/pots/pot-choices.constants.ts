/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { SettingChoice, SettingShares } from '../setting-pattern';

const POT_CONTENTS: readonly SettingChoice[] = [
  { value: 'rupee', label: msg('randomizer-world:block.bushes.content.rupee') },
  { value: 'blue-rupee', label: msg('randomizer-world:block.bushes.content.blue-rupee') },
  { value: 'heart', label: msg('randomizer-world:block.bushes.content.heart') },
  { value: 'magic', label: msg('randomizer-world:block.bushes.content.magic') },
  { value: 'full-magic', label: msg('randomizer-world:block.pots.content.full-magic') },
  { value: 'bomb', label: msg('randomizer-world:block.bushes.content.bomb') },
  { value: 'arrows', label: msg('randomizer-world:block.bushes.content.arrows') },
  { value: 'fairy', label: msg('randomizer-world:block.bushes.content.fairy') },
  { value: 'bee', label: msg('randomizer-world:block.bushes.content.bee') },
  { value: 'nothing', label: msg('randomizer-world:block.bushes.content.nothing') },
];

const SECRET_OF_CONTENT: Readonly<Record<string, number>> = {
  'rupee': 1, 'blue-rupee': 7, 'heart': 11, 'magic': 12, 'full-magic': 13, 'bomb': 10, 'arrows': 9, 'fairy': 20, 'bee': 3, 'nothing': 0,
};

const START_SHARES: SettingShares = {
  'rupee': 6, 'blue-rupee': 9, 'heart': 26, 'magic': 10, 'full-magic': 2, 'bomb': 10, 'arrows': 8, 'fairy': 2, 'bee': 2, 'nothing': 25,
};

export { POT_CONTENTS, SECRET_OF_CONTENT, START_SHARES };
