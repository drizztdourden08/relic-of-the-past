/* @layer renderer-app @kind logic */
import { readLoadout } from '@rotp/navigation';

const readCounters = (): object | null => {
  const loadout = readLoadout();
  if (!loadout) return null;
  const { hearts, magic, consumables, smallKeysHere } = loadout;
  return { hearts, magic, ...consumables, smallKeysHere };
};

export { readCounters };
