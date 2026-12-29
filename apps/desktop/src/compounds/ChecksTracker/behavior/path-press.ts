/* @layer renderer-components @kind logic */
import type { KeyboardEvent } from 'react';
import type { CheckRecord, CheckStatus } from '@rotp/game-data';
import type { PathPress, TrackerPath } from '../ChecksTracker.type';

const PRESS_KEYS: ReadonlySet<string> = new Set(['Enter', ' ']);

const pathPress = (path: TrackerPath | undefined, check: CheckRecord, status: CheckStatus): PathPress => {
  if (!path || status === 'completed') return {};
  const press = (): void => path.onAsk(check.id, status !== 'blocked');
  return {
    role: 'button',
    tabIndex: 0,
    'aria-pressed': path.target === check.id,
    'data-path': path.target === check.id ? 'shown' : 'offered',
    onClick: press,
    onKeyDown: (event: KeyboardEvent) => {
      if (!PRESS_KEYS.has(event.key)) return;
      event.preventDefault();
      press();
    },
  };
};

export { pathPress };
