/* @layer site-kit @kind hook */
import { useCallback, useMemo, useState } from 'react';
import { checkRunFile } from '@rotp/run-record';
import type { CheckRunProps, CheckRunState, PickedRunFile } from '../CheckRun.type';

const useCheckRun = (onPick: CheckRunProps['onPick']): CheckRunState => {
  const [file, setFile] = useState<PickedRunFile | null>(null);
  const [typed, setTyped] = useState('');
  const result = useMemo(() => (file === null ? null : checkRunFile(file.text)), [file]);

  const pick = useCallback(() => {
    void onPick().then((picked) => {
      if (picked !== null) setFile(picked);
    });
  }, [onPick]);

  return { file, result, typed, setTyped, pick };
};

export { useCheckRun };
