/* @layer shared-hud @kind logic */
import { ADDRESS_MARK } from '../moment/moment.constants';
import type { HudMenuData } from '../menu-data.type';

const pairAddress = (address: string | null, { lists }: HudMenuData): string | null => {
  if (address === null) return null;
  const [node = '', ...keys] = address.split(ADDRESS_MARK);
  const entries = Object.values(lists).flat();
  const others = keys.map((key) => entries.find(({ id }) => id === key)?.pairOf ?? key);
  return [node, ...others].join(ADDRESS_MARK);
};

export { pairAddress };
