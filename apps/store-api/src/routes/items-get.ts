/* @layer store-api @kind logic */
import { kindsAsked, KINDS_PARAM, STORE_ROUTES } from '@rotp/hub-contracts';
import type { ItemResponse } from '@rotp/hub-contracts';
import { notFound, queryParam } from '@rotp/hub-server';
import type { Route } from '@rotp/hub-server';
import { requirePlayer } from '../auth/player';
import { ratingsRepo } from '../db/ratings-repo';
import { installsRepo } from '../db/installs-repo';
import { loadVisibleItem } from '../items/item-guards';
import { projectItem } from '../items/project-item';
import { signItem } from '../media/sign-media';

const itemsGet: Route = {
  ...STORE_ROUTES.itemsGet,
  handler: async ({ req, res, params }) => {
    const player = await requirePlayer(req);
    const item = await loadVisibleItem(params.id, player);
    if (!kindsAsked(queryParam(req, KINDS_PARAM)).includes(item.kind)) throw notFound('This pack needs a newer version of Relic of the Past.');
    const userId = player.caller.userId;
    const [myRating, installed, signed] = await Promise.all([
      ratingsRepo.starsOf(item.id, userId),
      installsRepo.hasInstalled(item.id, userId),
      signItem(projectItem(item, player)),
    ]);
    const body: ItemResponse = { item: signed, myRating, installed };
    res.status(200).json(body);
  },
};

export { itemsGet };
