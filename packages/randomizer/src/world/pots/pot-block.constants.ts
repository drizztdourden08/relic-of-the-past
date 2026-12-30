/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { ORIGINAL_PRESET, WAY, WAY_LABEL } from '../setting-blocks/setting-words.constants';
import { POT_CONTENTS, START_SHARES } from './pot-choices.constants';
import { POT_PLACES } from './pot-places.constants';
import { potPreview } from './pot-preview';
import type { SettingBlock } from '../setting-pattern';
import type { PotCommon, PotFields } from './pots.type';

const POT_BLOCK: SettingBlock<PotFields, PotCommon> = {
  key: 'pots',
  label: msg('randomizer-world:block.pots'),
  help: msg('randomizer-world:block.pots.help'),
  group: 'world',
  sharedStart: true,
  places: POT_PLACES,
  fields: {
    way: {
      kind: 'pick', label: WAY_LABEL,
      of: [WAY.original, { value: 'moved', label: msg('randomizer-world:block.bushes.way.moved') }, WAY.custom],
      start: 'original',
    },
    contents: {
      kind: 'shares', label: msg('randomizer-world:block.bushes.contents'), of: POT_CONTENTS, start: START_SHARES,
      shown: ({ way }) => way === 'custom',
    },
    keys: {
      kind: 'switch', label: msg('randomizer-world:block.pots.keys'), help: msg('randomizer-world:block.pots.keys.help'), start: false,
      shown: ({ way }) => way !== 'original',
    },
    switches: {
      kind: 'switch', label: msg('randomizer-world:block.pots.switches'), help: msg('randomizer-world:block.pots.switches.help'), start: false,
      shown: ({ way }) => way !== 'original',
    },
  },
  presets: [
    ORIGINAL_PRESET,
    {
      id: 'moved',
      label: msg('randomizer-world:block.bushes.way.moved'),
      help: msg('randomizer-world:block.pots.preset.moved.help'),
      place: { way: 'moved' },
    },
    {
      id: 'search',
      label: msg('randomizer-world:block.pots.preset.search'),
      help: msg('randomizer-world:block.pots.preset.search.help'),
      place: { way: 'moved', keys: true, switches: true },
    },
    {
      id: 'generous',
      label: msg('randomizer-world:block.bushes.preset.generous'),
      help: msg('randomizer-world:block.pots.preset.generous.help'),
      place: {
        way: 'custom',
        contents: { 'rupee': 10, 'blue-rupee': 20, 'heart': 20, 'magic': 15, 'full-magic': 5, 'bomb': 15, 'arrows': 10, 'fairy': 5, 'bee': 0, 'nothing': 0 },
      },
    },
    {
      id: 'bare',
      label: msg('randomizer-world:block.pots.preset.bare'),
      help: msg('randomizer-world:block.pots.preset.bare.help'),
      place: {
        way: 'custom',
        contents: { 'rupee': 10, 'blue-rupee': 0, 'heart': 5, 'magic': 5, 'full-magic': 0, 'bomb': 3, 'arrows': 2, 'fairy': 0, 'bee': 5, 'nothing': 70 },
      },
    },
  ],
  preview: potPreview,
};

export { POT_BLOCK };
