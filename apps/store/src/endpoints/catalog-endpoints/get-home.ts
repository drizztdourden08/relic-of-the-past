/* @layer store-site @kind logic */
import { KINDS_QUERY, knownCards } from '@rotp/hub-contracts';
import type { HomeResponse } from '@rotp/hub-contracts';
import { storeApi } from '../store-client';

const getHome = async (): Promise<HomeResponse> => {
  const home = await storeApi.request<HomeResponse>('home', { query: KINDS_QUERY });
  const { featured, popular, topRated, fresh } = home;
  return { ...home, featured: knownCards(featured), popular: knownCards(popular), topRated: knownCards(topRated), fresh: knownCards(fresh) };
};

export { getHome };
