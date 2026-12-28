/* @layer renderer-lib @kind logic */
import type { StudioPack } from '@app/stores/sprite-studio-store';

const placeIn = (ids: readonly string[], id: string): number => (ids.includes(id) ? ids.indexOf(id) : ids.length);

const orderedPacks = (packs: readonly StudioPack[], order: readonly string[], onIds: readonly string[]): StudioPack[] => {
  const known = order.length === 0 ? onIds : order;
  const listed = [...packs].sort((one, other) => placeIn(known, one.id) - placeIn(known, other.id));
  const inUse = onIds.flatMap((id) => listed.filter((pack) => pack.id === id));
  let next = 0;
  return listed.map((pack) => {
    if (!onIds.includes(pack.id)) return pack;
    next += 1;
    return inUse[next - 1] ?? pack;
  });
};

export { orderedPacks };
