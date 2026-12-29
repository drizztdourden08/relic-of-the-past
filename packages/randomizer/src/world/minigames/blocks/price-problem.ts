/* @layer shared-game @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { BlockSetting } from '../../setting-pattern';
import type { PriceValues } from './block-fields.type';
import { blockText } from './block-text';

const cannotAsk = ({ price, asks, bottles }: PriceValues): boolean =>
  price !== 'original' && (asks.length === 0 || (asks.length === 1 && asks[0] === 'bottle' && bottles.length === 0));

const priceProblem = ({ shared, places }: BlockSetting): Text | null => {
  const used = Object.entries(places).filter(([place]) => !shared || place === 'all' || Object.keys(places).length === 1);
  return used.some(([, values]) => cannotAsk(values as PriceValues)) ? blockText('problem.price') : null;
};

export { priceProblem };
