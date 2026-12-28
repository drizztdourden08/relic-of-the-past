/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { originalValue } from '@rotp/languages';
import type { LanguageSetSummary, PackLanguage } from '@rotp/languages';
import type { DefaultOf } from '../NamesPackPage.type';
import { readSetNames } from './read-set-names';

const usePackDefaults = (languages: PackLanguage[], sets: LanguageSetSummary[]): DefaultOf => {
  const [names, setNames] = useState<Record<string, Record<string, string>>>({});
  const own = useMemo(
    () => languages.filter(({ key }) => sets.some(({ id }) => id === key)).map(({ key }) => key).join(' '),
    [languages, sets],
  );

  useEffect(() => {
    let live = true;
    void readSetNames(own.split(' ').filter(Boolean)).then((read) => { if (live) setNames(read); });
    return () => { live = false; };
  }, [own]);

  return useCallback(
    ({ key, family }, name) => names[key]?.[name] ?? originalValue(name, family ?? null)?.base ?? '',
    [names],
  );
};

export { usePackDefaults };
