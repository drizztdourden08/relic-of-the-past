/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { ORIGINAL_PRESET, WAY, WAY_LABEL } from '../setting-blocks/setting-words.constants';
import { BUSH_CONTENTS, BUSH_ENEMIES, START_SHARES } from './bush-choices.constants';
import { BUSH_PLACES } from './bush-places.constants';
import { bushPreview } from './bush-preview';
import { fieldValueIs } from '../setting-pattern';
import type { FieldValues, SettingBlock } from '../setting-pattern';
import type { BushCommon, BushFields } from './bushes.type';

const EVERY_ENEMY = BUSH_ENEMIES.map(({ value }) => value);

const hidesEnemies = ({ way, ambush }: FieldValues): boolean =>
  way === 'custom' || (ambush !== undefined && fieldValueIs.range(ambush) && ambush[1] > 0);

const BUSH_BLOCK: SettingBlock<BushFields, BushCommon> = {
  key: 'bushes',
  label: msg('randomizer-world:block.bushes'),
  help: msg('randomizer-world:block.bushes.help'),
  group: 'world',
  places: BUSH_PLACES,
  fields: {
    way: {
      kind: 'pick', label: WAY_LABEL,
      of: [WAY.original, { value: 'moved', label: msg('randomizer-world:block.bushes.way.moved') }, WAY.custom],
      start: 'original',
    },
    contents: {
      kind: 'shares', label: msg('randomizer-world:block.bushes.contents'), of: BUSH_CONTENTS, start: START_SHARES,
      shown: ({ way }) => way === 'custom',
    },
    ambush: {
      kind: 'range', label: msg('randomizer-world:block.bushes.ambush'), min: 0, max: 100, step: 5, start: [0, 0],
      valueText: (value) => `${value} %`, shown: ({ way }) => way !== 'custom',
    },
    enemies: {
      kind: 'ticks', label: msg('randomizer-world:block.bushes.enemies'), of: BUSH_ENEMIES, start: EVERY_ENEMY,
      shown: hidesEnemies,
    },
  },
  presets: [
    ORIGINAL_PRESET,
    {
      id: 'moved',
      label: msg('randomizer-world:block.bushes.way.moved'),
      help: msg('randomizer-world:block.bushes.preset.moved.help'),
      place: { way: 'moved' },
    },
    {
      id: 'generous',
      label: msg('randomizer-world:block.bushes.preset.generous'),
      help: msg('randomizer-world:block.bushes.preset.generous.help'),
      place: {
        way: 'custom',
        contents: { 'rupee': 25, 'blue-rupee': 15, 'heart': 20, 'magic': 15, 'bomb': 10, 'arrows': 10, 'fairy': 5, 'bee': 0, 'enemy': 0, 'nothing': 0 },
      },
    },
    {
      id: 'lurking',
      label: msg('randomizer-world:block.bushes.preset.lurking'),
      help: msg('randomizer-world:block.bushes.preset.lurking.help'),
      place: { ambush: [25, 25] },
    },
    {
      id: 'ambush',
      label: msg('randomizer-world:block.bushes.preset.ambush'),
      help: msg('randomizer-world:block.bushes.preset.ambush.help'),
      place: {
        way: 'custom',
        contents: { 'rupee': 10, 'blue-rupee': 0, 'heart': 5, 'magic': 5, 'bomb': 0, 'arrows': 0, 'fairy': 0, 'bee': 20, 'enemy': 50, 'nothing': 10 },
      },
    },
  ],
  preview: bushPreview,
};

export { BUSH_BLOCK };
