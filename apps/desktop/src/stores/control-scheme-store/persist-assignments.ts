/* @layer renderer-stores @kind logic */
import type { Assignments } from './control-scheme-store.type';

const persistAssignments = (assignments: Assignments): void => {
  window.dispatchEvent(new CustomEvent('settings:change', { detail: { modernScheme: { assignments } } }));
};

export { persistAssignments };
