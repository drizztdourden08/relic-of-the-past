/* @layer bridge-wasm @kind logic */
import type { ItemKey, Placement } from '@rotp/randomizer';
import { giftsInSave } from '../randomizer-client/server-gifts';

const startedWith = ({ startItems = [], startGear }: Placement): ItemKey[] =>
  [...startItems, ...(startGear?.from === 'file' ? startGear.items : [])];

const otherItems = (placement: Placement, isOnline: boolean): ItemKey[] => (isOnline ? giftsInSave() : startedWith(placement));

export { otherItems };
