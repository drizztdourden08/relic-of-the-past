/* @layer shared-input @kind logic */
import type { ButtonMapping, ModernBindings } from '@rotp/game-data';
import { ITEM_BUTTON } from './scheme-runtime.constants';

const withOneItem = (bindings: ModernBindings | null, mappings: readonly ButtonMapping[]): ModernBindings | null => {
  if (bindings === null) return null;
  const own = JSON.stringify(mappings.find(({ snesButton }) => snesButton === ITEM_BUTTON)?.binding ?? null);
  const slot = bindings.slots.find(({ binding }) => JSON.stringify(binding) === own) ?? bindings.slots[0];
  return { ...bindings, slots: slot === undefined ? [] : [slot] };
};

export { withOneItem };
