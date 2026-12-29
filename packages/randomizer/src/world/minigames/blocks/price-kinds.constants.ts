/* @layer shared-game @kind constants */
import type { PriceKind } from '../minigame.type';

const PRICE_KINDS = ['rupees', 'bombs', 'arrows', 'hearts', 'bottle', 'item'] as const satisfies readonly PriceKind[];

export { PRICE_KINDS };
