/* @layer shared-game @kind constants */
import { ORIGINAL_PRESET, WAY } from '../../setting-blocks/setting-words.constants';
import type { FieldValues, SettingBlock } from '../../setting-pattern';
import { mazePreview } from '../preview/maze-preview';
import type { MazeFields } from './block-fields.type';
import { blockChoice } from './block-choice';
import { blockText } from './block-text';
import { presetOf } from './preset-of';

const isNew = ({ way }: FieldValues): boolean => way !== 'original';

const MAZE_BLOCK: SettingBlock<MazeFields> = {
  key: 'maze_race',
  label: blockText('place.maze'),
  help: blockText('maze.help'),
  group: 'minigames',
  places: [{ id: 'maze', label: blockText('place.maze') }],
  fields: {
    way: { kind: 'pick', label: blockText('theMaze'), of: [WAY.original, { ...WAY.bySeed, label: blockText('theMaze.by-seed') }], start: 'original' },
    length: { kind: 'pick', label: blockText('length'), of: (['short', 'normal', 'long'] as const).map((value) => blockChoice(`length.${value}`)), start: 'normal', shown: isNew },
    loops: { kind: 'number', label: blockText('loops'), min: 0, max: 30, start: 6, shown: isNew },
    bushes: { kind: 'number', label: blockText('bushes'), min: 0, max: 100, start: 70, shown: isNew },
    finds: { kind: 'switch', label: blockText('finds'), start: true, shown: isNew },
    clock: { kind: 'pick', label: blockText('clock'), of: [blockChoice('clock.way'), blockChoice('clock.original')], start: 'way', shown: isNew },
    extra: { kind: 'number', label: blockText('extra'), min: 0, max: 120, start: 15, shown: (values) => isNew(values) && values['clock'] === 'way' },
    item: { kind: 'pick', label: blockText('mazeItem'), of: [blockChoice('mazeItem.in-time'), blockChoice('mazeItem.always')], start: 'in-time', shown: isNew },
    again: { kind: 'switch', label: blockText('again'), start: true, shown: isNew },
  },
  presets: [
    ORIGINAL_PRESET,
    presetOf('fair', { way: 'by-seed' }),
    presetOf('generous', { way: 'by-seed', length: 'short', extra: 40 }),
    presetOf('hard', { way: 'by-seed', length: 'long', loops: 2, bushes: 100, extra: 5 }),
  ],
  preview: mazePreview,
};

export { MAZE_BLOCK };
