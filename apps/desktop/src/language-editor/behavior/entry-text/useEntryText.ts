/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { fontReader, writableIndex } from '@rotp/languages';
import type { GlyphMetrics, Token } from '@rotp/languages';
import { useEntryLayout } from '@rotp/design/packs';
import type { SetNames } from '@rotp/design/packs';
import type { EntryText, EntryTextParams, FittedText } from './entry-text.type';
import { fittedText } from './fitted-text';

const writtenNames = (names: SetNames, metrics: GlyphMetrics | null): SetNames => (
  metrics === null ? names : { ...names, index: writableIndex(names.index, fontReader(metrics)) }
);

const useEntryText = (params: EntryTextParams): EntryText => {
  const { names, shown, metrics, terms } = params;
  const layout = useEntryLayout(metrics, terms);

  const fitted = useMemo(() => {
    const cache = new WeakMap<Token[], FittedText>();
    const own = writtenNames(names, metrics);
    const written = { names: own, shown: shown === names ? own : writtenNames(shown, metrics), metrics, terms };
    return (tokens: Token[]): FittedText => {
      const known = cache.get(tokens);
      if (known) return known;
      const fresh = fittedText(tokens, written);
      cache.set(tokens, fresh);
      return fresh;
    };
  }, [names, shown, metrics, terms]);

  return useMemo(() => ({
    layoutOf: (tokens) => layout.layoutOf(fitted(tokens).measured),
    layoutFor: (entry) => layout.layoutOf(fitted(entry.tokens).measured),
    startOf: (entry) => fitted(entry.tokens).start,
    readOf: (tokens) => fitted(tokens).read,
  }), [layout, fitted]);
};

export { useEntryText };
