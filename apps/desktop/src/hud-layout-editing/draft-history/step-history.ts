/* @layer renderer-components @kind logic */
import type { DraftHistory, HistoryStep } from './draft-history.type';

const stepHistory = (history: DraftHistory, step: HistoryStep): DraftHistory => {
  const { past, present, future } = history;
  if (!present) return history;
  if (step === 'undo') {
    const back = past.at(-1);
    return back ? { past: past.slice(0, -1), present: back, future: [present, ...future], stamp: 0 } : history;
  }
  const [forward, ...rest] = future;
  return forward ? { past: [...past, present], present: forward, future: rest, stamp: 0 } : history;
};

export { stepHistory };
