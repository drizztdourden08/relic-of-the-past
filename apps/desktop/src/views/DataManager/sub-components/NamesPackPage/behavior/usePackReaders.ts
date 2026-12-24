/* @layer renderer-components @kind hook */
import { useEffect, useState } from 'react';
import type { LanguageSetSummary, PackLanguage } from '@rotp/languages';
import { NO_READERS } from '../NamesPackPage.constants';
import type { PackReaders } from '../pack-cells.type';
import { readPackReaders } from './read-pack-readers';

const usePackReaders = (languages: PackLanguage[], sets: LanguageSetSummary[]): PackReaders => {
  const [readers, setReaders] = useState<PackReaders>(NO_READERS);

  useEffect(() => {
    let live = true;
    void readPackReaders(languages, sets).then((read) => { if (live) setReaders(read); });
    return () => { live = false; };
  }, [languages, sets]);

  return readers;
};

export { usePackReaders };
