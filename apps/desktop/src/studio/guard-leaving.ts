/* @layer renderer-components @kind logic */
import { leaveGuards, quitGuards } from '@drizztdourden08/brock-react';
import { answerPageChange } from './answer-page-change';

const guardLeaving = (mayLeave: () => Promise<boolean>): (() => void) => {
  const offLeave = leaveGuards.add(() => {
    queueMicrotask(() => { void answerPageChange(mayLeave); });
    return true;
  });
  const offQuit = quitGuards.addAsync(async () => ((await mayLeave()) ? 'quit' : 'stay'));
  return () => {
    offLeave();
    offQuit();
  };
};

export { guardLeaving };
