/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { DUNGEON_ITEM_CHOICES } from '../dungeon-items/dungeon-item-choices.constants';
import { elsewherePreview } from './elsewhere-preview';
import { isAnyElsewhere } from './is-any-elsewhere';
import type { SettingBlock } from '../setting-pattern';
import type { ElsewhereFields } from './elsewhere.type';

const ELSEWHERE_BLOCK: SettingBlock<ElsewhereFields> = {
  key: 'elsewhere',
  label: msg('randomizer-world:block.elsewhere'),
  help: msg('randomizer-world:block.elsewhere.help'),
  group: 'dungeon-items',
  used: isAnyElsewhere,
  places: DUNGEON_ITEM_CHOICES.map(({ value, label }) => ({ id: value, label })),
  fields: {
    share: {
      kind: 'number', label: msg('randomizer-world:block.elsewhere.share'), min: 0, max: 100, step: 5, start: 100,
      valueText: (value) => `${value} %`,
    },
  },
  presets: [
    { id: 'all', label: msg('randomizer-world:block.elsewhere.preset.all'), help: msg('randomizer-world:block.elsewhere.preset.all.help') },
    {
      id: 'half', label: msg('randomizer-world:block.elsewhere.preset.half'), help: msg('randomizer-world:block.elsewhere.preset.half.help'),
      place: { share: 50 },
    },
  ],
  preview: elsewherePreview,
};

export { ELSEWHERE_BLOCK };
