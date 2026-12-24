/* @layer store-api @kind logic */
import { kindsAsked, KINDS_PARAM, STORE_ROUTES } from '@rotp/hub-contracts';
import type { HomeResponse } from '@rotp/hub-contracts';
import { queryParam } from '@rotp/hub-server';
import type { Route } from '@rotp/hub-server';
import { requirePlayer } from '../auth/player';
import { cachedHome } from '../home/home-cache';

const home: Route = {
  ...STORE_ROUTES.home,
  handler: async ({ req, res }) => {
    await requirePlayer(req);
    const body: HomeResponse = await cachedHome(kindsAsked(queryParam(req, KINDS_PARAM)));
    res.status(200).json(body);
  },
};

export { home };
