/* @layer store-api @kind types */
import type { HomeView } from '@rotp/hub-contracts';

type HomeCacheEntry = { view: HomeView; at: number };

type HomeCacheSlot = Map<string, HomeCacheEntry>;

export type { HomeCacheSlot };
