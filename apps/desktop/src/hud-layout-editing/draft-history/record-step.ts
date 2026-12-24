/* @layer renderer-components @kind logic */
import { HISTORY_CAP } from './draft-history.constants';
import type { HudLayout } from '@rotp/hud';
import type { DraftHistory } from './draft-history.type';

const recordStep = (history: DraftHistory, next: HudLayout, stamp: number): DraftHistory => {
  const { past, present } = history;
  if (!present || next === present) return history;
  return { past: [...past, present].slice(-HISTORY_CAP), present: next, future: [], stamp };
};

export { recordStep };
