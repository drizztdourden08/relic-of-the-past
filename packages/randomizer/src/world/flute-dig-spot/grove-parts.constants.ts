/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { SettingChoice } from '../setting-pattern';

const GROVE_PARTS: readonly SettingChoice[] = [
  { value: 'north-west', label: msg('randomizer-world:block.flute.part.north-west') },
  { value: 'north-middle', label: msg('randomizer-world:block.flute.part.north-middle') },
  { value: 'north-east', label: msg('randomizer-world:block.flute.part.north-east') },
  { value: 'middle-west', label: msg('randomizer-world:block.flute.part.middle-west') },
  { value: 'middle-middle', label: msg('randomizer-world:block.flute.part.middle-middle') },
  { value: 'middle-east', label: msg('randomizer-world:block.flute.part.middle-east') },
  { value: 'south-west', label: msg('randomizer-world:block.flute.part.south-west') },
  { value: 'south-middle', label: msg('randomizer-world:block.flute.part.south-middle') },
  { value: 'south-east', label: msg('randomizer-world:block.flute.part.south-east') },
];

export { GROVE_PARTS };
