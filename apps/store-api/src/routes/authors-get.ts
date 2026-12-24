/* @layer store-api @kind logic */
import { kindsAsked, KINDS_PARAM, STORE_ROUTES } from '@rotp/hub-contracts';
import type { AuthorResponse } from '@rotp/hub-contracts';
import { notFound, queryParam, usersRepo } from '@rotp/hub-server';
import type { Route } from '@rotp/hub-server';
import { requirePlayer } from '../auth/player';
import { itemsRepo } from '../db/items-repo';
import { toCardView } from '../items/card-view';
import { signCards } from '../media/sign-media';

const authorsGet: Route = {
  ...STORE_ROUTES.authorsGet,
  handler: async ({ req, res, params }) => {
    await requirePlayer(req);
    const user = await usersRepo.get(params.userId);
    if (!user) throw notFound('No such author.');
    const published = (await itemsRepo.byAuthor(user.id)).filter((item) => item.status === 'published');
    const kinds = kindsAsked(queryParam(req, KINDS_PARAM));
    const ratingCount = published.reduce((sum, item) => sum + item.stats.ratingCount, 0);
    const ratingSum = published.reduce((sum, item) => sum + item.stats.ratingSum, 0);
    const body: AuthorResponse = {
      author: {
        userId: user.id,
        displayName: user.displayName,
        avatarUrl: user.avatarUrl,
        joinedAt: user.sites.store?.firstSeenAt ?? user.createdAt,
        installs: published.reduce((sum, item) => sum + item.stats.installs, 0),
        ratingCount,
        ratingAverage: ratingCount > 0 ? ratingSum / ratingCount : null,
      },
      items: await signCards(published.filter((item) => kinds.includes(item.kind)).map(toCardView)),
    };
    res.status(200).json(body);
  },
};

export { authorsGet };
