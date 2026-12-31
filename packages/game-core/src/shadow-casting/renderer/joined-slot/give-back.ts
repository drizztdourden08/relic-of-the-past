/* @layer bridge-wasm @kind logic */
import type { JoinedSlot, LayerToMove } from './joined-slot.type';
import { spareKey } from './spare-key';

const giveBack = ({ spares }: JoinedSlot, one: LayerToMove): void => {
  spares.set(spareKey(one), [...(spares.get(spareKey(one)) ?? []), one.layer]);
};

export { giveBack };
