/* @layer store-api @kind logic */
import type { HomeView, StoreKind } from '@rotp/hub-contracts';
import { STORE_LIMITS } from '@rotp/hub-contracts';
import { now } from '@rotp/hub-server';
import { buildHome } from '../build-home';
import { homeCacheSlot } from './home-cache-slot';

const cachedHome = async (kinds: readonly StoreKind[]): Promise<HomeView> => {
  const key = kinds.join(',');
  const cache = homeCacheSlot.get(key);
  if (cache && now() - cache.at < STORE_LIMITS.homeCacheMs) return cache.view;
  const view = await buildHome(kinds);
  homeCacheSlot.set(key, { view, at: now() });
  return view;
};

export { cachedHome };
