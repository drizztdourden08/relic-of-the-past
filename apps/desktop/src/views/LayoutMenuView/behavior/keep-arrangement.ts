/* @layer renderer-hud @kind logic */
import type { HudArrangement } from '@rotp/hud';

const keepArrangement = (before: HudArrangement, { sorts, orders, choices }: HudArrangement): void => {
  if (before.sorts === sorts && before.orders === orders && before.choices === choices) return;
  window.dispatchEvent(new CustomEvent('settings:change', { detail: { hudMenuOrder: { sorts, orders, choices } } }));
};

export { keepArrangement };
