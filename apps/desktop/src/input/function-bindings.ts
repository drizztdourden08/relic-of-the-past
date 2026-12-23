/* @layer renderer-lib @kind logic */
import type { FunctionMapping } from '@rotp/features';
import type { InputBinding } from '@rotp/game-data';

const known = new WeakMap<readonly FunctionMapping[], readonly InputBinding[]>();

const functionBindings = (mappings: readonly FunctionMapping[]): readonly InputBinding[] => {
  const ready = known.get(mappings);
  if (ready) return ready;
  const bindings = mappings.map(mapping => mapping.binding);
  known.set(mappings, bindings);
  return bindings;
};

export { functionBindings };
