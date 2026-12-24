/* @layer store-site @kind logic */
import { KINDS_QUERY, knownCards } from '@rotp/hub-contracts';
import type { AuthorResponse } from '@rotp/hub-contracts';
import { storeApi } from '../store-client';

const getAuthor = async (userId: string): Promise<AuthorResponse> => {
  const answer = await storeApi.request<AuthorResponse>('authorsGet', { params: { userId }, query: KINDS_QUERY });
  return { ...answer, items: knownCards(answer.items) };
};

export { getAuthor };
