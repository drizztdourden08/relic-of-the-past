/* @layer renderer-components @kind hook */
import { useCallback, useState } from 'react';
import { useText } from '@drizztdourden08/brock-react';
import { packErrorText } from '@app/storage/names-packs-store';

const usePackWork = () => {
  const textOf = useText();
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  const clear = useCallback(() => setStatus(null), []);
  const run = useCallback(async (work: () => Promise<string | null>): Promise<void> => {
    setBusy(true);
    setStatus(null);
    try {
      setStatus(await work());
    } catch (err) {
      setStatus(textOf(packErrorText(err)));
    } finally {
      setBusy(false);
    }
  }, [textOf]);

  return { busy, status, clear, run };
};

export { usePackWork };
