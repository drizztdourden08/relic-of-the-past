/* @layer renderer-components @kind logic */
import type { EntryFactsProps } from '@rotp/design/packs';
import type { SelectionParams } from './dialogue-view.type';

const selectionOf = (params: SelectionParams): EntryFactsProps | null => {
  const { dialogue, selected, text, work, variables, issues, words } = params;
  const entry = selected === null ? undefined : dialogue.find((candidate) => candidate.id === selected);
  if (entry === undefined) return null;

  const tokens = work[entry.id]?.tokens ?? entry.tokens;
  return {
    entry: tokens === entry.tokens ? entry : { ...entry, tokens },
    layout: text.layoutOf(tokens),
    variables,
    issues: issues[entry.id],
    words,
  };
};

export { selectionOf };
