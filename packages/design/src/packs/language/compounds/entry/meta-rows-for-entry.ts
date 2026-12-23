/* @layer renderer-components @kind logic */
import { contextFor } from '@rotp/game-data';
import { entryMetaRows } from './entry-meta-model';
import { factsForEntry } from './facts-for-entry';
import type { EntryFactsProps, MetaRow } from './entry.type';

const metaRowsForEntry = (props: EntryFactsProps): MetaRow[] => {
  const { entry, layout, variables, words } = props;
  return entryMetaRows({
    tokens: entry.tokens,
    facts: factsForEntry(entry.id),
    context: contextFor(entry.id) ?? null,
    blocks: layout.blocks,
    lineCount: layout.lines.length,
    variables,
    words,
  });
};

export { metaRowsForEntry };
