/* @layer shared-game @kind constants */
import type { FieldValues, SettingShares } from '../../setting-pattern';
import { PRIZE_RESULT } from '../results/result-codes.constants';
import type { ListFields } from './block-fields.type';
import { blockChoice } from './block-choice';
import { blockText } from './block-text';

const START_CONTENTS: SettingShares = {
  'rupees-1': 5, 'rupees-5': 10, 'rupees-20': 30, 'rupees-50': 15, 'rupees-100': 5, 'rupees-300': 0, 'bombs-1': 5, 'bombs-3': 5, 'bombs-10': 0,
  'arrows-1': 0, 'arrows-10': 10, heart: 10, magic: 0, bee: 0, nothing: 5,
};

const isListed = ({ way }: FieldValues): boolean => way !== 'original';

const LIST_FIELDS: ListFields = {
  way: {
    kind: 'pick', label: blockText('way'), start: 'original',
    of: ['original', 'chance', 'sure', 'limit'].map((value) => blockChoice('way', value)),
  },
  items: { kind: 'number', label: blockText('items'), min: 0, max: 10, start: 1, shown: isListed },
  percent: {
    kind: 'number', label: blockText('percent'), min: 1, max: 100, start: 10, shown: ({ way }) => way === 'chance' || way === 'limit',
  },
  at: { kind: 'range', label: blockText('at'), min: 1, max: 60, start: [1, 8], shown: ({ way }) => way === 'sure' },
  latest: { kind: 'number', label: blockText('latest'), min: 1, max: 60, start: 15, shown: ({ way }) => way === 'limit' },
  contents: {
    kind: 'shares', label: blockText('contents'), start: START_CONTENTS, shown: isListed,
    of: Object.keys(PRIZE_RESULT).map((value) => blockChoice('prize', value)),
  },
};

export { isListed, LIST_FIELDS };
