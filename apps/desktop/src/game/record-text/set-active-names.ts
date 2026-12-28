/* @layer renderer-app @kind logic */
import { NO_NAMES } from './active-names.constants';
import { activeNamesState } from './active-names-state';
import type { ActiveNames } from './record-text.type';

const setActiveNames = (next: ActiveNames): void => {
  activeNamesState.names = next.size === 0 ? NO_NAMES : next;
  for (const listener of activeNamesState.listeners) listener();
};

export { setActiveNames };
