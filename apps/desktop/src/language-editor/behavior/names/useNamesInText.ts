/* @layer renderer-components @kind hook */
import { useEffect, useState } from 'react';
import { nameCatalog, namesInDialogue } from '@rotp/languages';
import type { LanguageSet } from '@rotp/languages';
import { FIT_DEBOUNCE_MS } from './names.constants';

const useNamesInText = (set: LanguageSet | null): ReadonlySet<string> | null => {
  const [found, setFound] = useState<ReadonlySet<string> | null>(null);
  const id = set?.id ?? null;

  useEffect(() => { setFound(null); }, [id]);

  useEffect(() => {
    if (!set) return undefined;
    const timer = setTimeout(() => setFound(namesInDialogue(set, nameCatalog.all())), FIT_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [set]);

  return found;
};

export { useNamesInText };
