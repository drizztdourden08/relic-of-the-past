/* @layer shared-store @kind logic */
import type { HomeResponse } from '../api-types/api-types.type';
import { knownCards } from './known-cards';

const knownHome = (home: HomeResponse): HomeResponse => ({
  ...home,
  featured: knownCards(home.featured),
  popular: knownCards(home.popular),
  topRated: knownCards(home.topRated),
  fresh: knownCards(home.fresh),
});

export { knownHome };
