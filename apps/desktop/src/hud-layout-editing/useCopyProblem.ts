/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';
import { toast } from '@drizztdourden08/tessera/composites';

const COPY_TOAST_ID = 'hud-copy-problem';

const useCopyProblem = (): ((problem: Text) => void) => {
  const text = useText();
  return useCallback((problem: Text) => {
    toast({ id: COPY_TOAST_ID, message: text(problem), variant: 'danger' });
  }, [text]);
};

export { useCopyProblem };
