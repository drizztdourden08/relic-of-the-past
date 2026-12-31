/* @layer renderer-components @kind logic */
import type { KeyboardEvent } from 'react';
import type { CheckRecord, CheckStatus } from '@rotp/game-data';
import type { PathPress, TrackerPath } from './tracker-path.type';
import { PRESS_KEYS } from './path-press.constants';

const pathPress = (path: TrackerPath | undefined, check: CheckRecord, status: CheckStatus, tricks = ''): PathPress => {
  if (!path || status === 'completed') return {};
  const press = (): void => path.onAsk(check.id, status !== 'blocked', tricks);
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
