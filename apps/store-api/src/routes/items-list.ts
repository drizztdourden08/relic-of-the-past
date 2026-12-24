/* @layer store-api @kind logic */
import { isStoreKind, kindsAsked, KINDS_PARAM, STORE_ROUTES, STORE_LIMITS } from '@rotp/hub-contracts';
import type { ItemsListResponse, StoreKind } from '@rotp/hub-contracts';
import { badRequest, queryParam } from '@rotp/hub-server';
import type { Route } from '@rotp/hub-server';
import { requirePlayer } from '../auth/player';
import { itemsRepo } from '../db/items-repo';
import { toCardView } from '../items/card-view';
import { signCards } from '../media/sign-media';

const kindsOf = (one: string | undefined, list: string | undefined): readonly StoreKind[] => {
  if (one === undefined) return kindsAsked(list);
  if (!isStoreKind(one)) throw badRequest('Unknown kind.');
  return [one];
};

const itemsList: Route = {
  ...STORE_ROUTES.itemsList,
  handler: async ({ req, res }) => {
    await requirePlayer(req);
    const kinds = kindsOf(queryParam(req, 'kind'), queryParam(req, KINDS_PARAM));
    const page = await itemsRepo.listPublished(kinds, queryParam(req, 'cursor'), STORE_LIMITS.itemsPageSize);
    const body: ItemsListResponse = { items: await signCards(page.items.map(toCardView)), nextCursor: page.nextCursor };
    res.status(200).json(body);
  },
};

export { itemsList };
