/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { ORIGINAL_PRESET } from '../setting-blocks/setting-words.constants';
import type { SettingPreset } from '../setting-pattern';

const EVERY_HELP = ['reading', 'hint', 'clear', 'way'];

const TELLER_PRESETS: readonly SettingPreset[] = [
  ORIGINAL_PRESET,
  {
    id: 'helpful',
    label: msg('randomizer-world:block.tellers.preset.helpful'),
    help: msg('randomizer-world:block.tellers.preset.helpful.help'),
    place: { sells: EVERY_HELP },
  },
  {
    id: 'expensive',
    label: msg('randomizer-world:block.tellers.preset.expensive'),
    help: msg('randomizer-world:block.tellers.preset.expensive.help'),
    place: { sells: EVERY_HELP, hint: [80, 200], clear: [150, 350], minorWay: [250, 450], majorWay: [400, 500], ways: 2, heals: false },
  },
  {
    id: 'ways',
    label: msg('randomizer-world:block.tellers.preset.ways'),
    help: msg('randomizer-world:block.tellers.preset.ways.help'),
    place: { sells: ['way'], ways: 5 },
  },
];

export { TELLER_PRESETS };
