/* @layer renderer-components @kind logic */
import type { EntryFactsProps } from '@rotp/design/packs';

const entryNamesOf = ({ entry, variables }: Pick<EntryFactsProps, 'entry' | 'variables'>): string => {
  const keys = new Set(entry.tokens.flatMap((token) => (token.t === 'ref' ? [token.key] : [])));
  return [...keys].map((key) => variables.get(key)?.label ?? key).join(', ');
};

export { entryNamesOf };
