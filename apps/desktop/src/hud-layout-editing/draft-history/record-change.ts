/* @layer renderer-components @kind logic */
import { GROUP_MS } from './draft-history.constants';
import { recordStep } from './record-step';
import type { HudLayout } from '@rotp/hud';
import type { DraftHistory } from './draft-history.type';

const recordChange = (history: DraftHistory, next: HudLayout, now: number): DraftHistory => {
  const { past, present, stamp } = history;
  if (!present || next === present) return history;
  if (now - stamp < GROUP_MS) return { past, present: next, future: [], stamp: now };
  return recordStep(history, next, now);
};

export { recordChange };
