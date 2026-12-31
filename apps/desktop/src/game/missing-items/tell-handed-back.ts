/* @layer bridge-wasm @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { toast } from '@drizztdourden08/tessera/composites';
import type { ItemKey } from '@rotp/randomizer';
import { textOf } from '@app/shell/text-bridge';
import { itemKeyText } from '../record-text/item-key-text';
import { HANDED_BACK_TOAST_ID } from './missing-items.constants';

const tellHandedBack = (given: readonly ItemKey[]): void => {
  if (given.length === 0) return;
  const items = given.map(itemKeyText).join(', ');
  toast({ id: HANDED_BACK_TOAST_ID, message: textOf(msg('views-game-session:missingItems.handedBack', { items })), variant: 'info', duration: 0 });
};

export { tellHandedBack };
