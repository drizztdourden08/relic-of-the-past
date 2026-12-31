/* @layer renderer-app @kind logic */
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { saveOrder } from './save-order';

const swapMods = async (one: string, other: string): Promise<void> => {
  const order = [...useProfilesStore.getState().active?.mods ?? []];
  const at = order.indexOf(one);
  const to = order.indexOf(other);
  if (at < 0 || to < 0) return;
  [order[at], order[to]] = [other, one];
  await saveOrder(order);
};

export { swapMods };
