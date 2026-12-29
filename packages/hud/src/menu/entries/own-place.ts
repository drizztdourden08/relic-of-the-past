/* @layer shared-hud @kind logic */
import { VERSION_SOURCES } from '../../data/versions';

const ownPlace = (order: readonly string[] | undefined, shown: readonly string[], index: number): number => {
  const id = shown[index] ?? '';
  if (!order) return index;
  const partners = (VERSION_SOURCES[id]?.only ?? []).filter((one) => !shown.includes(one));
  const at = [id, ...partners].map((one) => order.indexOf(one)).find((place) => place >= 0);
  return at ?? order.length + index;
};

export { ownPlace };
