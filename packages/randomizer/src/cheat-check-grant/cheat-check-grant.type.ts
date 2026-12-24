/* @layer bridge-wasm @kind types */
type OriginalRefusal =
  | 'event' | 'prize' | 'boss' | 'shop-or-pond' | 'counter' | 'story-item' | 'dungeon-item' | 'no-item' | 'no-fact';

type OriginalGrantPlan = { receiveItemId: number; itemLabel: string } | { refusal: OriginalRefusal };

type CheckGrantPlan =
  | { kind: 'vanilla'; itemLabel: string }
  | { kind: 'original'; receiveItemId: number; itemLabel: string }
  | { kind: 'placed'; itemId: number; itemLabel: string; locationName: string }
  | { kind: 'blocked'; reason: string };

export type { CheckGrantPlan, OriginalGrantPlan, OriginalRefusal };
