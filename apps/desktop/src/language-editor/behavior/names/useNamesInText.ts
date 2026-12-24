/* @layer renderer-components @kind hook */
import { useEffect, useRef, useState } from 'react';
import { nameCatalog, namesInDialogue } from '@rotp/languages';
import type { LanguageSet } from '@rotp/languages';
import { FIT_DEBOUNCE_MS } from './names.constants';

const useNamesInText = (set: LanguageSet | null): ReadonlySet<string> | null => {
  const [found, setFound] = useState<ReadonlySet<string> | null>(null);
  const id = set?.id ?? null;
  const latest = useRef(set);
  latest.current = set;
  const dialogue = set?.dialogue;

  useEffect(() => { setFound(null); }, [id]);

  useEffect(() => {
    if (dialogue === undefined) return undefined;
    const timer = setTimeout(() => {
      if (latest.current) setFound(namesInDialogue(latest.current, nameCatalog.all()));
    }, FIT_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [id, dialogue]);

  return found;
};

export { useNamesInText };
