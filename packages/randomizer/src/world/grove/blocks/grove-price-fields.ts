/* @layer shared-game @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { PriceFields } from '../../minigames/blocks/block-fields.type';
import { PRICE_FIELDS } from '../../minigames/blocks/price-fields.constants';
import type { SettingField } from '../../setting-pattern';
import { isOn } from './shared-fields.constants';

const whileOn = <F extends SettingField>(field: F): F => ({ ...field, shown: (values) => isOn(values) && (field.shown?.(values) ?? true) });

const grovePriceFields = (label: Text, original: Text): PriceFields => {
  const { price, asks, rupees, bombs, arrows, hearts, bottles, rounds } = PRICE_FIELDS;
  const ways = price.of.map((choice) => (choice.value === 'original' ? { ...choice, label: original } : choice));
  return {
    price: whileOn({ ...price, label, of: ways }), asks: whileOn(asks), rupees: whileOn(rupees), bombs: whileOn(bombs),
    arrows: whileOn(arrows), hearts: whileOn(hearts), bottles: whileOn(bottles), rounds: whileOn(rounds),
  };
};

export { grovePriceFields };
