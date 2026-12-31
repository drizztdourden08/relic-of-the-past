/* @layer shared-types @kind types */
import type { StoreKind } from '@rotp/hub-contracts';

type StoreResult<T> = { ok: true; data: T } | { ok: false; error: string; signedOut: boolean };

type StoreDuplicateResult = { kind: StoreKind; name: string };

type PackReviews = { isReviewer: boolean; waiting: number };

interface StoreInvokeContract {
  'store:duplicate': (itemId: string) => Promise<StoreResult<StoreDuplicateResult>>;
  'store:packReviews': (withCount: boolean) => Promise<PackReviews | null>;
}

export type { PackReviews, StoreInvokeContract, StoreResult, StoreDuplicateResult };
