/* @layer electron-main @kind logic */
import { STORE_ROUTES } from '@rotp/hub-contracts';
import type { ReviewQueueResponse } from '@rotp/hub-contracts';
import { callApi } from '../../hub/client';
import { STORE_API } from '../../hub/endpoints';

const packsWaiting = async (token: string): Promise<number> => {
  try {
    const { entries } = await callApi<ReviewQueueResponse>(STORE_API, { route: STORE_ROUTES.reviewQueue, token });
    return new Set(entries.map(({ item }) => item.id)).size;
  } catch {
    return 0;
  }
};

export { packsWaiting };
