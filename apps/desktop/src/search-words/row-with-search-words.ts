/* @layer renderer-app @kind logic */
import type { SettingItemDef } from '@drizztdourden08/brock-react';
import { searchWordsFor } from './search-words-for';

const rowWithSearchWords = (item: SettingItemDef): SettingItemDef => {
  const keywords = searchWordsFor(`setting:${item.key}`);
  return keywords === undefined ? item : { ...item, keywords };
};

export { rowWithSearchWords };
