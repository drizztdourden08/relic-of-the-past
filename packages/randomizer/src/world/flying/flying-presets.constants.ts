/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { BOTH_LEVEL } from './flying-places.constants';
import type { SettingPreset } from '../setting-pattern';

const FLYING_PRESETS: readonly SettingPreset[] = [
  {
    id: 'dark',
    label: msg('randomizer-world:block.flying.preset.dark'),
    help: msg('randomizer-world:block.flying.preset.dark.help'),
    common: { level: 'dark' },
  },
  {
    id: 'both',
    label: msg('randomizer-world:block.flying.preset.both'),
    help: msg('randomizer-world:block.flying.preset.both.help'),
    common: { level: BOTH_LEVEL },
  },
  {
    id: 'known',
    label: msg('randomizer-world:block.flying.preset.known'),
    help: msg('randomizer-world:block.flying.preset.known.help'),
    common: { level: BOTH_LEVEL, been: 'both', crossing: 'once-been' },
  },
  {
    id: 'rabbit',
    label: msg('randomizer-world:block.flying.preset.rabbit'),
    help: msg('randomizer-world:block.flying.preset.rabbit.help'),
    common: { level: BOTH_LEVEL, pearl: 'rabbit' },
  },
  {
    id: 'surprise',
    label: msg('randomizer-world:block.flying.preset.surprise'),
    help: msg('randomizer-world:block.flying.preset.surprise.help'),
    common: { level: BOTH_LEVEL, offered: 'by-seed', some: [2, 4] },
  },
];

export { FLYING_PRESETS };
