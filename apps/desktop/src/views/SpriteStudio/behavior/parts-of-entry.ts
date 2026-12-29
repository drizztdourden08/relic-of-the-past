/* @layer renderer-components @kind logic */
import type { EntryFamily, StudioEntry } from '../SpriteStudio.type';

const partsOfEntry = (entry: StudioEntry, entries: readonly StudioEntry[]): EntryFamily => ({
  owners: entries.filter(({ id }) => entry.target?.partOf?.some((owner) => owner === id)),
  parts: entries.filter(({ target }) => target?.partOf?.some((owner) => owner === entry.id)),
});

export { partsOfEntry };
