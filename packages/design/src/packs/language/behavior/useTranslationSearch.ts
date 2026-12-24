/* @layer renderer-components @kind hook */
import { useEffect, useMemo, useState } from 'react';
import type { LanguageSet } from '@rotp/languages';
import type { EntryTextLookup, TranslationSearchState } from './translation-search.type';
import { findTranslationHits } from './find-translation-hits';
import { NO_HITS, SEARCH_DEBOUNCE_MS } from './language-behavior.constants';

const useTranslationSearch = (
  set: LanguageSet | null,
  query: string,
  textOf?: EntryTextLookup,
): TranslationSearchState => {
  const typed = query.trim().replace(/\s+/g, ' ');
  const [applied, setApplied] = useState(typed);

  useEffect(() => {
    const timer = setTimeout(() => setApplied(typed), SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [typed]);

  const hits = useMemo(
    () => (set && applied.length > 0 ? findTranslationHits(set, applied.toLowerCase(), textOf) : NO_HITS),
    [applied, set, textOf],
  );

  return { hits, count: hits.length, applied, pending: applied !== typed };
};

export { useTranslationSearch };
