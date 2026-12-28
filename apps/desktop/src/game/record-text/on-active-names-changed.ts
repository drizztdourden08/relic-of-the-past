/* @layer renderer-app @kind logic */
import { activeNamesState } from './active-names-state';

const onActiveNamesChanged = (listener: () => void): (() => void) => {
  activeNamesState.listeners.add(listener);
  return () => activeNamesState.listeners.delete(listener);
};

export { onActiveNamesChanged };
