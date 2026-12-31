/* @layer renderer-components @kind logic */
import type { GameSettings, GbaEntry } from '@rotp/features';

const isGbaEntryShown = ({ isBuilt }: GbaEntry, { developerToolsEnabled }: Pick<GameSettings, 'developerToolsEnabled'>): boolean =>
  isBuilt || developerToolsEnabled;

export { isGbaEntryShown };
