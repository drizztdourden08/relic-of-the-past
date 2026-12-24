/* @layer renderer-app @kind logic */
import { NO_NAMES } from './active-names.constants';
import type { ActiveNames } from './record-text.type';

const activeNamesState: { names: ActiveNames } = { names: NO_NAMES };

export { activeNamesState };
