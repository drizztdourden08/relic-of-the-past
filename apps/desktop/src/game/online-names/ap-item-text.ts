/* @layer bridge-wasm @kind logic */
import { itemKeyOfName } from '@rotp/randomizer';
import { deliveryItemText } from '../delivery-api/delivery-item-text';
import { hasRecordedNames } from './has-recorded-names';

const apItemText = (name: string, game?: string): string => (hasRecordedNames(game) ? deliveryItemText(itemKeyOfName(name)) : name);

export { apItemText };
