/* @layer renderer-app @kind logic */
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { saveOrder } from './save-order';

const moveMod = async (from: number, to: number): Promise<void> => {
  const order = [...useProfilesStore.getState().active?.mods ?? []];
  const [moved] = order.splice(from, 1);
  if (moved === undefined || from === to) return;
  order.splice(to, 0, moved);
  await saveOrder(order);
};

export { moveMod };
