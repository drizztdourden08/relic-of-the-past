/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { SettingChoice } from '../setting-pattern';

const FIND = {
  rupee: { value: 'rupee', label: msg('randomizer-world:block.bushes.content.rupee') },
  blueRupee: { value: 'blue-rupee', label: msg('randomizer-world:block.bushes.content.blue-rupee') },
  heart: { value: 'heart', label: msg('randomizer-world:block.bushes.content.heart') },
  magic: { value: 'magic', label: msg('randomizer-world:block.bushes.content.magic') },
  bomb: { value: 'bomb', label: msg('randomizer-world:block.bushes.content.bomb') },
  arrows: { value: 'arrows', label: msg('randomizer-world:block.bushes.content.arrows') },
  fairy: { value: 'fairy', label: msg('randomizer-world:block.bushes.content.fairy') },
  bee: { value: 'bee', label: msg('randomizer-world:block.bushes.content.bee') },
  enemy: { value: 'enemy', label: msg('randomizer-world:block.bushes.content.enemy') },
  nothing: { value: 'nothing', label: msg('randomizer-world:block.bushes.content.nothing') },
  fullMagic: { value: 'full-magic', label: msg('randomizer-world:block.pots.content.full-magic') },
} as const satisfies Record<string, SettingChoice>;

export { FIND };
