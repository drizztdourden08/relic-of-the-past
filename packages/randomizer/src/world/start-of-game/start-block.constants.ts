/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { ORIGINAL_PRESET } from '../setting-blocks/setting-words.constants';
import { startPreview } from './start-preview';
import type { SettingBlock } from '../setting-pattern';
import type { StartCommon, StartFields } from './start-of-game.type';

const START_BLOCK: SettingBlock<StartFields, StartCommon> = {
  key: 'start',
  label: msg('randomizer-world:block.start'),
  help: msg('randomizer-world:block.start.help'),
  group: 'world',
  places: [{ id: 'game', label: msg('randomizer-world:block.start') }],
  fields: {},
  common: {
    mode: {
      kind: 'pick',
      label: msg('randomizer-world:block.start.mode'),
      of: [
        { value: 'open', label: msg('randomizer-world:block.start.mode.open') },
        { value: 'standard', label: msg('randomizer-world:block.start.mode.standard') },
      ],
      start: 'standard',
    },
    uncle: {
      kind: 'pick',
      label: msg('randomizer-world:block.start.uncle'),
      of: [
        { value: 'anything', label: msg('randomizer-world:block.start.uncle.anything') },
        { value: 'weapon', label: msg('randomizer-world:block.start.uncle.weapon') },
      ],
      start: 'anything',
      shown: ({ mode }) => mode === 'open',
    },
  },
  presets: [
    {
      id: 'open',
      label: msg('randomizer-world:block.start.mode.open'),
      help: msg('randomizer-world:block.start.preset.open.help'),
      common: { mode: 'open' },
    },
    ORIGINAL_PRESET,
  ],
  preview: startPreview,
};

export { START_BLOCK };
