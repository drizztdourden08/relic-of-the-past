/* @layer renderer-appshell @kind hook */
import { useEffect } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { toast } from '@drizztdourden08/tessera/composites';
import { useRunStore } from '@app/stores/run-store';
import { runRefusalMessage } from './run-refusal-message';
import { RUN_REFUSAL_TOAST_MS } from './run-refusal-toast.constants';

const useRunRefusalToast = (): void => {
  const t = useT();
  const refusal = useRunStore((s) => s.refusal);

  useEffect(() => {
    if (refusal === null) return;
    const { kind } = refusal;
    toast({ id: `run-refused:${kind}`, message: runRefusalMessage(kind, t), variant: 'warning', duration: RUN_REFUSAL_TOAST_MS });
  }, [refusal, t]);
};

export { useRunRefusalToast };
