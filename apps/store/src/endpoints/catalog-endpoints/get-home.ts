/* @layer store-site @kind logic */
import { KINDS_QUERY, knownHome } from '@rotp/hub-contracts';
import type { HomeResponse } from '@rotp/hub-contracts';
import { storeApi } from '../store-client';

const getHome = async (): Promise<HomeResponse> =>
  knownHome(await storeApi.request<HomeResponse>('home', { query: KINDS_QUERY }));

export { getHome };
