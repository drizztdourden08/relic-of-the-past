/* @layer shared-game @kind logic */
import { asNativeReceiveId, getItem } from '@rotp/game-data';
import type { TellerPrice } from './teller.type';

const shownItemIdOf = ({ item }: TellerPrice): number | undefined =>
  (item === undefined ? undefined : asNativeReceiveId(getItem(item).gameId?.receiveItemId));

export { shownItemIdOf };
