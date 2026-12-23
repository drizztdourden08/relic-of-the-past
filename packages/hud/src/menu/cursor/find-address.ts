/* @layer shared-hud @kind logic */
import { ADDRESS_MARK } from '../moment/moment.constants';
import type { HudMenuView } from '../menu-view.type';

const suffixOf = (address: string | null): string => {
  const at = address?.indexOf(ADDRESS_MARK) ?? -1;
  return at < 0 ? '' : (address ?? '').slice(at);
};

const findAddress = (to: string, { focusables, focused }: HudMenuView): string | null => {
  const has = (address: string): boolean => focusables.some(({ id }) => id === address);
  if (has(to)) return to;
  const beside = `${to}${suffixOf(focused)}`;
  if (has(beside)) return beside;
  return focusables.find(({ id }) => id.startsWith(`${to}${ADDRESS_MARK}`))?.id ?? null;
};

export { findAddress };
