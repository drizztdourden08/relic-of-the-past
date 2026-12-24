/* @layer store-site @kind logic */
import { KINDS_QUERY } from '@rotp/hub-contracts';
import type { ItemResponse } from '@rotp/hub-contracts';
import { storeApi } from '../store-client';

const getItem = (id: string) => storeApi.request<ItemResponse>('itemsGet', { params: { id }, query: KINDS_QUERY });

export { getItem };
