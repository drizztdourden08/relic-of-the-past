/* @layer bridge-wasm @kind logic */
import { getItemByGameId } from '@rotp/game-data';
import { itemLabel } from '@rotp/randomizer';
import { inGameLanguage } from '@app/shell/game-locale';
import { textOf } from '@app/shell/text-bridge';
import { itemName } from '../record-text/item-name';

const deliveryLabel = (itemId: number): string => inGameLanguage(() => {
  const item = getItemByGameId({ receiveItemId: itemId });
  return item ? itemName(item) : textOf(itemLabel(itemId));
});

export { deliveryLabel };
