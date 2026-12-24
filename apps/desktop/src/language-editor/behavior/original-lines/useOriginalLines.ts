/* @layer renderer-components @kind hook */
import { useEffect, useMemo, useState } from 'react';
import type { LanguageSet, Token } from '@rotp/languages';
import { getLanguageSet } from '@app/storage/languages-store';
import { originalLine } from './original-line';
import type { OriginalLookup, OriginalTexts } from './original-lines.type';

const useOriginalLines = (set: LanguageSet | null): OriginalLookup => {
  const base = set === null || set.id === set.base ? null : set.base;
  const [texts, setTexts] = useState<OriginalTexts | null>(null);

  useEffect(() => {
    if (base === null) return undefined;
    let live = true;
    getLanguageSet(base)
      .then((found) => {
        if (live && found) setTexts({ base, lines: new Map(found.dialogue.map(({ id, tokens }) => [id, tokens])) });
      })
      .catch(() => { if (live) setTexts(null); });
    return () => { live = false; };
  }, [base]);

  return useMemo(() => {
    const known = new Map<number, Token[]>();
    return (entryId) => {
      const tokens = texts !== null && texts.base === base ? texts.lines.get(entryId) : undefined;
      if (set === null || tokens === undefined) return null;
      const held = known.get(entryId) ?? originalLine({ set, entryId, tokens });
      known.set(entryId, held);
      return held;
    };
  }, [set, base, texts]);
};

export { useOriginalLines };
