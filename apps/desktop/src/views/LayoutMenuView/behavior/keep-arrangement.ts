/* @layer renderer-hud @kind logic */
import type { HudArrangement } from '@rotp/hud';

const keepArrangement = (before: HudArrangement, { sorts, orders }: HudArrangement): void => {
  if (before.sorts === sorts && before.orders === orders) return;
  window.dispatchEvent(new CustomEvent('settings:change', { detail: { hudMenuOrder: { sorts, orders } } }));
};

export { keepArrangement };
