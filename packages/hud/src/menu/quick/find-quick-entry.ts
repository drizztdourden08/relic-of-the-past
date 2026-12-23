/* @layer shared-hud @kind logic */
import type { QuickEntry, QuickSought } from './quick.type';

const findQuickEntry = (entries: readonly QuickEntry[], sought: QuickSought | null): QuickEntry | undefined => (
  entries.find(({ list, entry }) => entry.id === sought?.entry && (!sought.list || sought.list === list))
);

export { findQuickEntry };
