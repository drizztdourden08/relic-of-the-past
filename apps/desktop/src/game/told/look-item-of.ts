/* @layer bridge-wasm @kind logic */
import { asNativeReceiveId, getItem } from '@rotp/game-data';
import type { ItemId } from '@rotp/game-data';
import type { Placement } from '@rotp/randomizer';
import { NO_LOOK } from './told.constants';

const lookItemOf = ({ traps }: Placement, look: number): ItemId | undefined => {
  if (look === NO_LOOK) return undefined;
  return traps?.looks.find((item) => item !== null && asNativeReceiveId(getItem(item).gameId?.receiveItemId) === look) ?? undefined;
};

export { lookItemOf };
