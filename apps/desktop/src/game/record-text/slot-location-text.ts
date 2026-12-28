/* @layer renderer-app @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { getCheck } from '@rotp/game-data';
import { pondRungOf, shopSlotLocationOf } from '@rotp/randomizer';
import { textOf } from '@app/shell/text-bridge';
import { recordText } from './record-text-of';

const shelfText = (location: string): string | undefined => {
  const purchase = shopSlotLocationOf(location);
  if (purchase === undefined) return undefined;
  const { id, name } = getCheck(purchase.slot.checkId);
  const place = recordText('check', id, name);
  return purchase.depthIndex === 0 ? place : textOf(msg('randomizer-rotp:location.restock', { place, purchase: purchase.depthIndex + 1 }));
};

const pondText = (location: string): string | undefined => {
  const pond = pondRungOf(location);
  return pond && `${textOf(msg(`randomizer-rotp:pond.name.${pond.pondId}`))} ${pond.rung}`;
};

const slotLocationText = (location: string): string | undefined => shelfText(location) ?? pondText(location);

export { slotLocationText };
