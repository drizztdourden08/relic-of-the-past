/* @layer renderer-hooks @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { currencySpriteOf, priceSpriteOf } from '../currency-sprites';
import { itemKeyOfName } from '@rotp/randomizer';
import type { PondPlan, PondSetting } from '@rotp/randomizer';
import type { PondPreviewModel } from '@app/compounds/WishingPondRow';
import type { PondCharge } from './pond-preview.type';
import { itemAt } from '@app/checked-access';
import { itemName } from '@app/game/record-text';
import { pondPreviewNote } from './pond-preview-note';
import { NO_PRIZE_LABEL } from './pond-preview.constants';

const chipTextOf = (charge: PondCharge, price: number): string => {
  const { demand } = charge;
  if (demand === undefined) return String(price);
  if (demand.currency === 'item') return itemName({ id: itemKeyOfName(demand.itemName), name: demand.itemName });
  return String(demand.currency === 'bottle' ? demand.amount ?? 1 : demand.amount);
};

const pondPreviewOf = (
  setting: PondSetting, plan: PondPlan, charges: readonly PondCharge[], text: (text: Text) => string,
): PondPreviewModel => ({
  steps: plan.throws.map((entry, index) => {
    const charge = itemAt(charges, index);
    return {
      key: `throw-${index}`,
      label: text(entry.prize >= 0 ? msg('randomizer-rotp:pond-preview.prize', { number: entry.prize + 1 }) : NO_PRIZE_LABEL),
      sprite: charge.demand === undefined ? currencySpriteOf('rupees') : priceSpriteOf(charge.demand),
      value: chipTextOf(charge, entry.price),
      active: setting.mode !== 'capacity',
    };
  }),
  note: text(pondPreviewNote(setting, plan.locations.length, charges)),
});

export { pondPreviewOf };
