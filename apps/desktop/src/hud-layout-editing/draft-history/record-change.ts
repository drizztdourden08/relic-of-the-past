/* @layer renderer-components @kind logic */
import { GROUP_MS, HISTORY_CAP } from './draft-history.constants';
import type { HudLayout } from '@rotp/hud';
import type { DraftHistory } from './draft-history.type';

const recordChange = (history: DraftHistory, next: HudLayout, now: number): DraftHistory => {
  const { past, present, stamp } = history;
  if (!present || next === present) return history;
  if (now - stamp < GROUP_MS) return { past, present: next, future: [], stamp: now };
  return { past: [...past, present].slice(-HISTORY_CAP), present: next, future: [], stamp: now };
};

export { recordChange };
