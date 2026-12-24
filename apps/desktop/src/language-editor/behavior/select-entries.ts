/* @layer renderer-components @kind logic */
import { contextFor } from '@rotp/game-data';
import type { DialogueEntry } from '@rotp/languages';
import type { SelectParams } from './select-entries.type';

const selectEntries = (params: SelectParams): DialogueEntry[] => {
  const { entries, filter, issues, work } = params;
  if (filter === 'all') return entries;
  if (filter === 'warnings') return entries.filter((entry) => (issues[entry.id]?.length ?? 0) > 0);
  if (filter === 'unsaved') return entries.filter((entry) => (work[entry.id]?.tokens ?? null) !== null);
  return entries.filter((entry) => Boolean(contextFor(entry.id)?.choice));
};

export { selectEntries };
