/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import type { EntryWords } from '@rotp/design/packs';
import { entryWords } from './entry-words';

const useEntryWords = (): EntryWords => {
  const t = useT();
  return useMemo(() => entryWords(t), [t]);
};

export { useEntryWords };
