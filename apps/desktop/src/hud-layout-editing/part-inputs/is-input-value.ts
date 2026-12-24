/* @layer renderer-components @kind logic */
import type { HudInputValue } from '@rotp/hud';

const isInputValue = (value: unknown): value is HudInputValue => {
  if (value === null || ['string', 'number', 'boolean'].includes(typeof value)) return true;
  return typeof value === 'object' && Object.values(value).every(isInputValue);
};

export { isInputValue };
