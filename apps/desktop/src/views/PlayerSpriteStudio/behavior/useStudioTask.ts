/* @layer renderer-hooks @kind logic */
import { useState, useCallback } from 'react';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';
import { errorText } from '@app/storage/localized-error';

const useStudioTask = () => {
  const text = useText();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<Text | null>(null);

  const run = useCallback(async (task: () => Promise<unknown>) => {
    setBusy(true);
    setError(null);
    try { await task(); } catch (err) {
      setError(errorText(err));
    } finally { setBusy(false); }
  }, []);

  return { busy, error: error === null ? null : text(error), run };
};

export { useStudioTask };
