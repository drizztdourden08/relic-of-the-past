/* @layer electron-main @kind logic */
import { HUB_ROUTES, hasRight } from '@rotp/hub-contracts';
import type { PackReviews } from '@app/ipc';
import { callApi } from '../../hub/client';
import { STORE_API } from '../../hub/endpoints';
import type { MeResponse } from '../../hub/identity.type';
import { readToken } from '../../hub/token-store';
import { NOT_A_REVIEWER, REVIEW_RIGHT } from './pack-reviews.constants';
import { packsWaiting } from './packs-waiting';

const packReviews = async (withCount: boolean): Promise<PackReviews | null> => {
  try {
    const token = await readToken();
    if (!token) return null;
    const { rights } = await callApi<MeResponse>(STORE_API, { route: HUB_ROUTES.me, token });
    if (!hasRight(rights, REVIEW_RIGHT)) return NOT_A_REVIEWER;
    return { isReviewer: true, waiting: withCount ? await packsWaiting(token) : 0 };
  } catch {
    return null;
  }
};

export { packReviews };
