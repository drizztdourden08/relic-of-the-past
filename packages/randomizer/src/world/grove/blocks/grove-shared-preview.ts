/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { pricePreview } from '../../minigames/preview/price-preview';
import type { GrovePlaceValues } from './grove-fields.type';

const groveSharedPreview = (game: 'ball' | 'pots', values: GrovePlaceValues): readonly Text[] => {
  const { wins, items, percent, at, latest, every, price } = values;
  const last = wins === 'sure' ? Math.max(at[1], at[0] + items - 1) : Math.max(latest, items);
  const hasItems = wins !== 'none' && items > 0;
  return [
    msg('randomizer-world:block.grove.preview.items', { wins: hasItems ? wins : 'none', items, percent, from: at[0], to: last, every: hasItems ? every : 1 }),
    price === 'original' ? msg('randomizer-world:block.grove.preview.price', { game }) : pricePreview(values),
  ];
};

export { groveSharedPreview };
