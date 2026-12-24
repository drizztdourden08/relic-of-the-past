/* @layer store-site @kind logic */
import { KINDS_QUERY, knownCards } from '@rotp/hub-contracts';
import type { ItemsListResponse } from '@rotp/hub-contracts';
import { storeApi } from '../store-client';

const listItems = async (cursor: string | null): Promise<ItemsListResponse> => {
  const page = await storeApi.request<ItemsListResponse>('itemsList', { query: { ...KINDS_QUERY, cursor: cursor ?? undefined } });
  return { ...page, items: knownCards(page.items) };
};

export { listItems };
