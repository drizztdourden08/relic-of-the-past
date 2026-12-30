/* @layer renderer-app @kind types */
import type { Point } from '@rotp/game-core';

interface ShopOffer {
  shopId: string;
  side: string;
  sold: number;
  steps: number;
  soldOut: boolean;
  item: string | null;
  price: string | null;
  position: Point | null;
}

interface PondAsk {
  pondId: string;
  rung: number;
  ladder: string | null;
  item: string | null;
  demand: string | null;
}

interface CheckSale {
  shop?: ShopOffer | null;
  pond?: PondAsk;
}

export type { CheckSale, PondAsk, ShopOffer };
