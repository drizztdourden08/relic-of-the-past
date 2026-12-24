/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useState } from 'react';
import { isSeriousWarning } from '@rotp/navigation';
import type { SaveAsk, SaveAskParams } from './studio-tab.type';

const useSaveAsk = ({ warnings, dirty, save }: SaveAskParams) => {
  const [answer, setAnswer] = useState<((saved: boolean) => void) | null>(null);
  const serious = useMemo(() => warnings.filter(isSeriousWarning), [warnings]);

  const askedSave = useCallback((): Promise<boolean> => {
    if (!dirty || serious.length === 0) return save();
    return new Promise((resolve) => { setAnswer(() => resolve); });
  }, [dirty, serious, save]);

  const cancel = useCallback(() => {
    answer?.(false);
    setAnswer(null);
  }, [answer]);

  const confirm = useCallback(() => {
    if (answer !== null) void save().then(answer);
    setAnswer(null);
  }, [answer, save]);

  const ask: SaveAsk = { open: answer !== null, warnings: serious, confirm, cancel };
  return { ask, askedSave };
};

export { useSaveAsk };
