/* @layer renderer-hooks @kind hook */
import { useEffect, useRef } from 'react';
import { confirmSave, leaveGuards, quitGuards, useT } from '@drizztdourden08/brock-react';
import { useLightStudioStore } from '@app/stores/light-studio-store';
import { answerPageChange } from '@app/studio';

const useLightGuard = (isDirty: boolean, save: () => Promise<boolean>): void => {
  const t = useT();
  const latest = useRef(save);
  latest.current = save;

  useEffect(() => {
    if (!isDirty) return undefined;
    const mayLeave = async (): Promise<boolean> => {
      const answer = await confirmSave({
        title: t('light-studio:leave.title'),
        message: t('light-studio:leave.message'),
        confirmLabel: t('light-studio:action.save'),
        discardLabel: t('light-studio:leave.discard'),
        cancelLabel: t('light-studio:leave.keep'),
      });
      if (answer === 'save') return latest.current();
      if (answer === 'discard') useLightStudioStore.getState().discard();
      return answer === 'discard';
    };
    const offLeave = leaveGuards.add(() => {
      queueMicrotask(() => { void answerPageChange(mayLeave); });
      return true;
    });
    const offQuit = quitGuards.addAsync(async () => ((await mayLeave()) ? 'quit' : 'stay'));
    return () => {
      offLeave();
      offQuit();
    };
  }, [isDirty, t]);
};

export { useLightGuard };
