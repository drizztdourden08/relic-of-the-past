/* @layer renderer-components @kind hook */
import { useEffect, useState } from 'react';
import type { NamePack } from '@rotp/languages';
import { readNamesPack } from '@app/storage/names-packs-store';
import { NO_LOADED } from './language-pack.constants';
import type { LoadedPacks } from './language-pack.type';

/** The packs behind the ids, null while they load. An id with no installed pack is left out. */
const useAppliedPacks = (ids: readonly string[]): NamePack[] | null => {
  const [loaded, setLoaded] = useState<LoadedPacks>(NO_LOADED);
  const wanted = ids.join('\n');

  useEffect(() => {
    let live = true;
    const load = async () => {
      const keys = wanted === '' ? [] : wanted.split('\n');
      const found = await Promise.all(keys.map((id) => readNamesPack(id).catch(() => null)));
      if (live) setLoaded({ ids: wanted, packs: found.flatMap((pack) => (pack ? [pack] : [])) });
    };
    void load();
    return () => { live = false; };
  }, [wanted]);

  return loaded.ids === wanted ? loaded.packs : null;
};

export { useAppliedPacks };
