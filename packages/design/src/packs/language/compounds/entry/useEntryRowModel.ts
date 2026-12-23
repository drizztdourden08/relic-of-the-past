/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { entryRowModel } from './entry-row-model';
import { ENTRY_WORDS } from './entry-words.constants';
import type { EntryFactsProps, EntryRowModel } from './entry.type';

const useEntryRowModel = (props: EntryFactsProps & { highlight?: string }): EntryRowModel => {
  const { entry, layout, variables, issues, words = ENTRY_WORDS, highlight = '' } = props;
  return useMemo(() => entryRowModel({
    entry, blocks: layout.blocks, lineCount: layout.lines.length, variables, issues, words, highlight,
  }), [entry, layout.blocks, layout.lines.length, variables, issues, words, highlight]);
};

export { useEntryRowModel };
