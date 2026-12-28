/* @layer bridge-wasm @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { receiptJumpText } from '../foreign-items/receipt-jump-text';

const itemLabel = (itemId: number): Text =>
  receiptJumpText(itemId) ?? msg('randomizer-rotp:receipt-jump.unknown', { id: String(itemId) });

export { itemLabel };
