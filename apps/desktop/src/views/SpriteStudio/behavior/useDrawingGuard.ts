/* @layer renderer-hooks @kind hook */
import { useCallback, useEffect, useRef } from 'react';
import { leaveGuards, quitGuards, useT } from '@drizztdourden08/brock-react';
import { answerPageChange } from './answer-page-change';
import { askToLeave } from './ask-to-leave';
import type { OpenDrawing } from './open-drawing.type';

const useDrawingGuard = ({ name, dirty, save, hold }: OpenDrawing): void => {
  const t = useT();
  const latest = useRef(save);
  latest.current = save;

  const mayLeave = useCallback(() => askToLeave(t, { name, save: () => latest.current() }), [name, t]);

  useEffect(() => {
    if (!dirty) return undefined;
    hold(mayLeave);
    const offLeave = leaveGuards.add(() => {
      queueMicrotask(() => { void answerPageChange(mayLeave); });
      return true;
    });
    const offQuit = quitGuards.addAsync(async () => ((await mayLeave()) ? 'quit' : 'stay'));
    return () => {
      hold(null);
      offLeave();
      offQuit();
    };
  }, [dirty, hold, mayLeave]);
};

export { useDrawingGuard };
