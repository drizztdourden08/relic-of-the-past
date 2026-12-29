/* @layer shared-game @kind constants */
import { ORIGINAL_PRESET, WAY } from '../../setting-blocks/setting-words.constants';
import type { FieldValues, NumberField, SettingBlock } from '../../setting-pattern';
import { archeryPreview } from '../preview/archery-preview';
import type { ArcheryFields } from './block-fields.type';
import { archeryProblem } from './archery-problem';
import { blockChoice } from './block-choice';
import { blockText } from './block-text';
import { presetOf } from './preset-of';
import { HARD_PRICE } from './presets.constants';
import { PRICE_FIELDS } from './price-fields.constants';

const GOALS = ['hits-3', 'hits-4', 'hits-5', 'row-3', 'row-4', 'row-5'] as const;

const isOwn = ({ way }: FieldValues): boolean => way !== 'original';

const payField = (step: number, start: number): NumberField =>
  ({ kind: 'number', label: blockText(`pay.${step}`), min: 0, max: 300, start, shown: isOwn });

const ARCHERY_BLOCK: SettingBlock<ArcheryFields> = {
  key: 'archery_game',
  label: blockText('place.archery'),
  help: blockText('archery.help'),
  group: 'minigames',
  places: [{ id: 'archery', label: blockText('place.archery') }],
  fields: {
    way: { kind: 'pick', label: blockText('rules'), of: [WAY.original, WAY.custom], start: 'original' },
    goals: { kind: 'ticks', label: blockText('goals'), of: GOALS.map((goal) => blockChoice('goal', goal)), start: ['hits-3'], shown: isOwn },
    shots: { kind: 'number', label: blockText('shots'), min: 1, max: 10, start: 5, shown: isOwn },
    good: { kind: 'number', label: blockText('good'), min: 1, max: 4, start: 3, shown: isOwn },
    bad: { kind: 'number', label: blockText('bad'), min: 0, max: 5, start: 4, shown: isOwn },
    speed: { kind: 'number', label: blockText('speed'), min: 50, max: 200, start: 100, shown: isOwn },
    pay1: payField(1, 4),
    pay2: payField(2, 8),
    pay3: payField(3, 16),
    pay4: payField(4, 32),
    pay5: payField(5, 64),
    ...PRICE_FIELDS,
  },
  presets: [
    ORIGINAL_PRESET,
    presetOf('fair', { way: 'custom', goals: ['hits-3'] }),
    presetOf('generous', { way: 'custom', goals: ['hits-3', 'row-3'], shots: 7, good: 4, bad: 2, price: 'by-seed', rupees: [5, 15] }),
    presetOf('hard', { way: 'custom', goals: ['hits-5', 'row-4'], speed: 140, bad: 5, ...HARD_PRICE, rupees: [20, 200] }),
  ],
  preview: archeryPreview,
  problem: archeryProblem,
};

export { ARCHERY_BLOCK };
