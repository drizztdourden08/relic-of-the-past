/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useRef, useState } from 'react';
import type { LanguageSet } from '@rotp/languages';
import { errorMessage } from '@app/storage/error-message';
import { useT } from '@drizztdourden08/brock-react';
import { loadWorkingSet } from './persistence/load-working-set';
import type { SetLoaderParams } from './set-loader.type';

const useSetLoader = (params: SetLoaderParams) => {
  const { id, readOnly, reset } = params;
  const t = useT();
  const [set, setSet] = useState<LanguageSet | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const current = useRef<LanguageSet | null>(null);
  const words = useRef(t);
  words.current = t;

  const adopt = useCallback((loaded: LanguageSet | null) => {
    current.current = loaded;
    setSet(loaded);
    reset(loaded);
  }, [reset]);

  useEffect(() => {
    if (!id) { adopt(null); setError(null); setLoading(false); return; }
    let cancelled = false;
    setLoading(true);
    setError(null);
    loadWorkingSet(id, readOnly)
      .then((loaded) => {
        if (cancelled) return;
        adopt(loaded);
        if (!loaded) setError(words.current('language-editor:load.not-found', { id }));
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        adopt(null);
        setError(errorMessage(err));
        setLoading(false);
      });
    return () => { cancelled = true; };
  }, [adopt, id, readOnly]);

  return { set, setSet, current, loading, error };
};

export { useSetLoader };
