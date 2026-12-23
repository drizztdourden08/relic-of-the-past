/* @layer renderer-hud @kind logic */
import type { HudQuickEvent } from '@rotp/hud';
import type { QuickRelay } from '../QuickMenuLayer.type';

const createQuickRelay = (): QuickRelay => {
  let current: ((event: HudQuickEvent) => void) | null = null;
  return {
    send: (event) => current?.(event),
    listen: (listener) => { current = listener; },
  };
};

export { createQuickRelay };
