/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { sells } from './sells';
import {
  HELP_CHOICES, MAJOR_CHOICES, MAJOR_ITEM_CHOICES, PAY_CHOICES, PICKED_CHOICES, SHOWN_ITEM_CHOICES, STAY_CHOICES, TELLS_CHOICES,
} from './teller-choices.constants';
import { PRICE_RANGE, STOCK_RANGE } from './teller-prices.constants';
import type { FieldValues } from '../setting-pattern';
import type { TellerCommon, TellerFields } from './teller.type';

const isMoreThanReading = (values: FieldValues): boolean => sells('hint')(values) || sells('clear')(values) || sells('way')(values);

const stockText = (value: number) => (value === 0
  ? msg('randomizer-world:block.tellers.no-limit') : msg('randomizer-world:block.tellers.stock', { count: value }));

const TELLER_FIELDS: TellerFields = {
  sells: { kind: 'ticks', label: msg('randomizer-world:block.tellers.sells'), of: HELP_CHOICES, start: ['reading'] },
  hint: { kind: 'range', label: msg('randomizer-world:block.tellers.price.hint'), ...PRICE_RANGE, start: [20, 60], shown: sells('hint') },
  clear: { kind: 'range', label: msg('randomizer-world:block.tellers.price.clear'), ...PRICE_RANGE, start: [60, 150], shown: sells('clear') },
  minorWay: { kind: 'range', label: msg('randomizer-world:block.tellers.price.minor-way'), ...PRICE_RANGE, start: [120, 250], shown: sells('way') },
  majorWay: { kind: 'range', label: msg('randomizer-world:block.tellers.price.major-way'), ...PRICE_RANGE, start: [200, 400], shown: sells('way') },
  rises: { kind: 'switch', label: msg('randomizer-world:block.tellers.rises'), start: true, shown: isMoreThanReading },
  pays: { kind: 'ticks', label: msg('randomizer-world:block.tellers.pays'), of: PAY_CHOICES, start: ['rupees'], shown: isMoreThanReading },
  shows: {
    kind: 'ticks', label: msg('randomizer-world:block.tellers.shows'), of: SHOWN_ITEM_CHOICES,
    start: SHOWN_ITEM_CHOICES.map(({ value }) => value),
    shown: (values) => isMoreThanReading(values) && Array.isArray(values.pays) && values.pays.includes('item'),
  },
  hints: {
    kind: 'number', label: msg('randomizer-world:block.tellers.stock.hint'), ...STOCK_RANGE, start: 0, valueText: stockText, shown: sells('hint'),
  },
  clears: {
    kind: 'number', label: msg('randomizer-world:block.tellers.stock.clear'), ...STOCK_RANGE, start: 0, valueText: stockText, shown: sells('clear'),
  },
  ways: { kind: 'number', label: msg('randomizer-world:block.tellers.stock.way'), ...STOCK_RANGE, start: 3, valueText: stockText, shown: sells('way') },
  heals: { kind: 'switch', label: msg('randomizer-world:block.tellers.heals'), start: true, shown: isMoreThanReading },
};

const TELLER_COMMON: TellerCommon = {
  choice: { kind: 'pick', label: msg('randomizer-world:block.tellers.choice'), of: PICKED_CHOICES, start: 'next' },
  tells: { kind: 'pick', label: msg('randomizer-world:block.tellers.tells'), of: TELLS_CHOICES, start: 'major' },
  major: { kind: 'pick', label: msg('randomizer-world:block.tellers.major'), of: MAJOR_CHOICES, start: 'by-class' },
  majorItems: {
    kind: 'ticks', label: msg('randomizer-world:block.tellers.major-items'), of: MAJOR_ITEM_CHOICES,
    start: MAJOR_ITEM_CHOICES.map(({ value }) => value), shown: ({ major }) => major === 'custom',
  },
  stays: { kind: 'pick', label: msg('randomizer-world:block.tellers.stays'), of: STAY_CHOICES, start: 'taken' },
};

export { TELLER_COMMON, TELLER_FIELDS };
