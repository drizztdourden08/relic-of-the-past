/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { WAY } from '../setting-blocks/setting-words.constants';
import type { SettingPreset } from '../setting-pattern';

const scopePresetsOf = (lead: string): readonly SettingPreset[] => [
  {
    id: 'all',
    label: msg('randomizer-world:block.scope.preset.all'),
    help: msg('randomizer-world:block.scope.preset.all.help'),
  },
  {
    id: 'original',
    label: WAY.original.label,
    help: msg('randomizer-world:block.scope.preset.original.help'),
    common: { [lead]: false },
  },
  {
    id: 'half',
    label: msg('randomizer-world:block.scope.preset.half'),
    help: msg('randomizer-world:block.scope.preset.half.help'),
    place: { way: 'by-seed', share: [50, 50] },
  },
  {
    id: 'surprise',
    label: msg('randomizer-world:block.scope.preset.surprise'),
    help: msg('randomizer-world:block.scope.preset.surprise.help'),
    place: { way: 'by-seed', share: [0, 100] },
  },
];

export { scopePresetsOf };
