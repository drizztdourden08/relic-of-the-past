/* @layer shared-game @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { SettingRange } from '../../setting-pattern';
import { groveText } from './grove-text';

const grovePricePreview = (game: 'ball' | 'pots', price: string, [from, to]: SettingRange): Text =>
  groveText('preview.price', { price: price === 'original' ? game : price, from, to });

export { grovePricePreview };
