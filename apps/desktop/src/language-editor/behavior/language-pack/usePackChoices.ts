/* @layer renderer-components @kind hook */
import { useEffect, useMemo, useState } from 'react';
import type { LanguageSet, NamePackSummary } from '@rotp/languages';
import { listNamesPacks } from '@app/storage/names-packs-store';
import { coversLanguage } from './covers-language';
import type { PackChoice } from './language-pack.type';

const usePackChoices = (set: LanguageSet | null): PackChoice[] => {
  const [packs, setPacks] = useState<NamePackSummary[]>([]);

  useEffect(() => {
    let live = true;
    const load = async () => {
      const found = await listNamesPacks().catch(() => []);
      if (live) setPacks(found);
    };
    void load();
    return () => { live = false; };
  }, []);

  return useMemo(() => (
    set === null ? [] : packs.map((pack) => ({ id: pack.id, title: pack.title, covers: coversLanguage(pack, set) }))
  ), [packs, set]);
};

export { usePackChoices };
