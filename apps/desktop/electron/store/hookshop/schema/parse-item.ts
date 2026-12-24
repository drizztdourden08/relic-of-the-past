/* @layer electron-main @kind logic */
import { mainText } from '../../../lib/main-text';
import type { CatalogItem } from '@drizztdourden08/brock-catalog/main';
import { isStoreKind } from '@rotp/hub-contracts';
import type { ItemResponse } from '@rotp/hub-contracts';
import { ANSWER_UNREADABLE, NEWER_KIND } from '../hookshop.constants';
import { isObject } from './is-object';

const parseItem = (value: unknown): CatalogItem => {
  if (!isObject(value) || !isObject(value.item) || typeof value.item.id !== 'string') throw new Error(mainText(ANSWER_UNREADABLE));
  if (!isStoreKind(value.item.kind)) throw new Error(mainText(NEWER_KIND));
  const answer = value as ItemResponse;
  return { ...answer, id: answer.item.id };
};

export { parseItem };
