/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { optionText } from '../options/option-text';
import { START_GEAR_CHOICES } from './start-gear.constants';
import type { FieldValues } from '../setting-pattern';

const startGearPreview = ({ items, more, rupees }: FieldValues): readonly Text[] => {
  const ticked = START_GEAR_CHOICES.filter(({ value }) => Array.isArray(items) && items.includes(value));
  return [
    ...(ticked.length === 0 ? [] : [msg('randomizer-world:block.start.preview.items', {
      get items() { return ticked.map(({ label }) => optionText(label)).join(', '); },
    })]),
    ...(typeof more === 'number' && more > 0 ? [msg('randomizer-world:block.start.preview.more', { count: more })] : []),
    ...(typeof rupees === 'number' && rupees > 0 ? [msg('randomizer-world:block.start.preview.rupees', { count: rupees })] : []),
  ];
};

export { startGearPreview };
