/* @layer electron-main @kind logic */
import { mainText } from '../../../lib/main-text';
import { knownCards } from '@rotp/hub-contracts';
import type { HomeResponse } from '@rotp/hub-contracts';
import { ANSWER_UNREADABLE, HOME_SHELVES } from '../hookshop.constants';
import { isObject } from './is-object';

const parseHome = (value: unknown): HomeResponse => {
  if (!isObject(value) || typeof value.welcome !== 'string') throw new Error(mainText(ANSWER_UNREADABLE));
  if (!HOME_SHELVES.every((shelf) => Array.isArray(value[shelf]))) throw new Error(mainText(ANSWER_UNREADABLE));
  const home = value as HomeResponse;
  const { featured, popular, topRated, fresh } = home;
  return { ...home, featured: knownCards(featured), popular: knownCards(popular), topRated: knownCards(topRated), fresh: knownCards(fresh) };
};

export { parseHome };
