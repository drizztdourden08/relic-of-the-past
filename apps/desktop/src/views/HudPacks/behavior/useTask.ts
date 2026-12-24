/* @layer renderer-components @kind hook */
import { useCallback, useState } from 'react';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';
import { hudErrorText } from '@app/hud/hud-pack-actions';
import type { TaskNotice } from './task-notice.type';

const useTask = () => {
  const text = useText();
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<TaskNotice | null>(null);

  const run = useCallback(async (work: () => Promise<Text | null>): Promise<void> => {
    setBusy(true);
    setNotice(null);
    try {
      const done = await work();
      if (done !== null) setNotice({ tone: 'success', text: done });
    } catch (err) {
      setNotice({ tone: 'danger', text: hudErrorText(err, text) });
    } finally {
      setBusy(false);
    }
  }, [text]);

  return { busy, notice, run };
};

export { useTask };
