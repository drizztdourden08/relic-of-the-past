/* @layer shared-input @kind logic */
import { bindingsListeners } from './bindings-listeners';
import { schemeRuntime } from './scheme-runtime-state';
import { withOneItem } from './with-one-item';

const publishBindings = (): void => {
  const { everyBinding, hasOneItem, mappings } = schemeRuntime;
  const next = hasOneItem ? withOneItem(everyBinding, mappings) : everyBinding;
  schemeRuntime.bindings = next;
  for (const listener of bindingsListeners) {
    try { listener(next); } catch (e: unknown) { console.error('[controls] bindings listener failed', e); }
  }
};

export { publishBindings };
