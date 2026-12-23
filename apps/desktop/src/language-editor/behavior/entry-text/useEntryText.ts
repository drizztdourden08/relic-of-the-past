/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { fontReader, writableIndex } from '@rotp/languages';
import type { Token } from '@rotp/languages';
import { useEntryLayout } from '@rotp/design/packs';
import type { EntryText, EntryTextParams, FittedText } from './entry-text.type';
import { fittedText } from './fitted-text';

const useEntryText = (params: EntryTextParams): EntryText => {
  const { names, metrics, terms } = params;
  const layout = useEntryLayout(metrics, terms);

  const fitted = useMemo(() => {
    const cache = new WeakMap<Token[], FittedText>();
    const index = metrics === null ? names.index : writableIndex(names.index, fontReader(metrics));
    return (tokens: Token[]): FittedText => {
      const known = cache.get(tokens);
      if (known) return known;
      const fresh = fittedText(tokens, { names: { ...names, index }, metrics, terms });
      cache.set(tokens, fresh);
      return fresh;
    };
  }, [names, metrics, terms]);

  return useMemo(() => ({
    layoutOf: (tokens) => layout.layoutOf(fitted(tokens).measured),
    layoutFor: (entry) => layout.layoutOf(fitted(entry.tokens).measured),
    startOf: (entry) => fitted(entry.tokens).start,
    readOf: (tokens) => fitted(tokens).read,
  }), [layout, fitted]);
};

export { useEntryText };
