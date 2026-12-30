/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { ORIGINAL_PRESET, WAY } from '../setting-blocks/setting-words.constants';
import { oneHitPreview } from './one-hit-preview';
import { MINUTE_STEP } from './one-hit.constants';
import type { FieldValues, SettingBlock, SettingFields } from '../setting-pattern';
import type { OneHitFields } from './one-hit.type';

const isOn = ({ where }: FieldValues): boolean => where !== WAY.original.value;

const ONE_HIT_BLOCK: SettingBlock<SettingFields, OneHitFields> = {
  key: 'one_hit',
  label: msg('randomizer-world:block.one-hit'),
  help: msg('randomizer-world:block.one-hit.help'),
  group: 'enemies',
  places: [{ id: 'game', label: msg('randomizer-world:block.one-hit') }],
  fields: {},
  common: {
    where: {
      kind: 'pick', label: msg('randomizer-world:block.one-hit.where'),
      of: [
        WAY.original,
        { value: 'everywhere', label: msg('randomizer-world:block.one-hit.where.everywhere') },
        { value: 'dungeons', label: msg('randomizer-world:block.one-hit.where.dungeons') },
        { value: 'bosses', label: msg('randomizer-world:block.one-hit.where.bosses') },
      ],
      start: WAY.original.value,
    },
    minutes: {
      kind: 'range', label: msg('randomizer-world:block.one-hit.minutes'), help: msg('randomizer-world:block.one-hit.minutes.help'),
      min: 0, max: 240, step: MINUTE_STEP, start: [0, 0], shown: isOn,
    },
    fairy: { kind: 'switch', label: msg('randomizer-world:block.one-hit.fairy'), start: true, shown: isOn },
    fall: { kind: 'switch', label: msg('randomizer-world:block.one-hit.fall'), help: msg('randomizer-world:block.one-hit.fall.help'), start: true, shown: isOn },
  },
  presets: [
    ORIGINAL_PRESET,
    {
      id: 'bosses', label: msg('randomizer-world:block.one-hit.preset.bosses'), help: msg('randomizer-world:block.one-hit.preset.bosses.help'),
      common: { where: 'bosses' },
    },
    {
      id: 'late', label: msg('randomizer-world:block.one-hit.preset.late'), help: msg('randomizer-world:block.one-hit.preset.late.help'),
      common: { where: 'everywhere', minutes: [60, 120] },
    },
    {
      id: 'glass', label: msg('randomizer-world:block.one-hit.preset.glass'), help: msg('randomizer-world:block.one-hit.preset.glass.help'),
      common: { where: 'everywhere', fairy: false },
    },
  ],
  preview: oneHitPreview,
};

export { ONE_HIT_BLOCK };
