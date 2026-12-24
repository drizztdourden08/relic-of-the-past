/* @layer bridge-wasm @kind logic */
import type { ItemKey } from '@rotp/randomizer';
import { inGameLanguage } from '@app/shell/game-locale';
import { itemKeyText } from '../record-text/item-key-text';

const deliveryItemText = (item: ItemKey): string => inGameLanguage(() => itemKeyText(item));

export { deliveryItemText };
