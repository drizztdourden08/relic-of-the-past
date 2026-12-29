/* @layer shared-game @kind types */
import type { PriceKind } from '../minigame.type';

interface PriceDraw {
  kind: PriceKind;
  share: number;
  item: string;
}

export type { PriceDraw };
