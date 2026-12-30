/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { ORIGINAL_PRESET } from '../setting-blocks/setting-words.constants';
import { flutePreview } from './flute-preview';
import { GROVE_PARTS } from './grove-parts.constants';
import type { SettingBlock } from '../setting-pattern';
import type { FluteCommon, FluteFields } from './flute-block.type';

const EVERY_PART = GROVE_PARTS.map(({ value }) => value);

const FLUTE_BLOCK: SettingBlock<FluteFields, FluteCommon> = {
  key: 'flute_dig',
  label: msg('randomizer-world:block.flute'),
  help: msg('randomizer-world:desc.flute_dig_spot'),
  group: 'world',
  lead: 'spot',
  places: [],
  fields: {},
  common: {
    spot: { kind: 'switch', label: msg('randomizer-world:option.flute_dig_spot'), start: false },
    parts: { kind: 'ticks', label: msg('randomizer-world:block.flute.parts'), of: GROVE_PARTS, start: EVERY_PART },
  },
  presets: [
    ORIGINAL_PRESET,
    {
      id: 'anywhere',
      label: msg('randomizer-world:block.flute.preset.anywhere'),
      help: msg('randomizer-world:block.flute.preset.anywhere.help'),
      common: { spot: true },
    },
    {
      id: 'near',
      label: msg('randomizer-world:block.flute.preset.near'),
      help: msg('randomizer-world:block.flute.preset.near.help'),
      common: { spot: true, parts: ['north-west', 'north-middle'] },
    },
    {
      id: 'far',
      label: msg('randomizer-world:block.flute.preset.far'),
      help: msg('randomizer-world:block.flute.preset.far.help'),
      common: { spot: true, parts: ['south-west', 'south-middle', 'south-east'] },
    },
  ],
  preview: flutePreview,
  problem: ({ common: { spot, parts } }) => (spot === true && Array.isArray(parts) && parts.length === 0
    ? msg('randomizer-world:block.flute.problem') : null),
};

export { EVERY_PART, FLUTE_BLOCK };
