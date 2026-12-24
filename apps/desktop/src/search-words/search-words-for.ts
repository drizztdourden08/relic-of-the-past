/* @layer renderer-app @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { MessageKey, Text } from '@drizztdourden08/brock-core/i18n';
import words from '@app/locales/en/search-words.json';

const searchWordsFor = (entryId: string): Text | undefined => {
  const slot = entryId.replace(/[:/#]/g, '.');
  return slot in words ? msg(`search-words:${slot}` as MessageKey) : undefined;
};

export { searchWordsFor };
