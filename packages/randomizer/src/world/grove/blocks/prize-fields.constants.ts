/* @layer shared-game @kind constants */
import { blockChoice } from '../../minigames/blocks/block-choice';
import { LIST_FIELDS } from '../../minigames/blocks/list-fields.constants';
import type { FieldValues, SettingShares } from '../../setting-pattern';
import type { GrovePrizeFields } from './grove-fields.type';
import { groveChoice } from './grove-choice';
import { groveText } from './grove-text';
import { isOn } from './shared-fields.constants';

const hasPrizes = (values: FieldValues): boolean => isOn(values) && values['wins'] !== 'none';

const winsBy = (...ways: readonly string[]) => (values: FieldValues): boolean => hasPrizes(values) && ways.includes(String(values['wins']));

const { items, percent, at, latest, contents } = LIST_FIELDS;

const SMALL_THINGS = contents.of.filter(({ value }) => value !== 'bee');

const ONLY_ITEMS: SettingShares = Object.fromEntries(SMALL_THINGS.map(({ value }) => [value, value === 'nothing' ? 100 : 0]));

const GROVE_PRIZE_FIELDS: GrovePrizeFields = {
  wins: {
    kind: 'pick', label: groveText('wins'), start: 'sure', shown: isOn,
    of: [groveChoice('wins.none'), blockChoice('way.sure'), blockChoice('way.chance'), blockChoice('way.limit')],
  },
  items: { ...items, start: 3, shown: hasPrizes },
  at: { ...at, label: groveText('at'), start: [1, 3], shown: winsBy('sure') },
  percent: { ...percent, start: 40, shown: winsBy('chance', 'limit') },
  latest: { ...latest, label: groveText('latest'), start: 10, shown: winsBy('limit') },
  every: { kind: 'number', label: groveText('every'), help: groveText('every.help'), min: 1, max: 5, start: 1, shown: hasPrizes },
  contents: { ...contents, label: groveText('contents'), of: SMALL_THINGS, start: ONLY_ITEMS, shown: hasPrizes },
};

export { GROVE_PRIZE_FIELDS };
