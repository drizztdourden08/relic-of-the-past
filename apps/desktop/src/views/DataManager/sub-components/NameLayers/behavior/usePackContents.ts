/* @layer renderer-components @kind hook */
import { useEffect, useState } from 'react';
import type { NamePack } from '@rotp/languages';
import { readNamesPack } from '@app/storage/names-packs-store';
import type { PackNamesProps } from '../sub-components/PackNames.type';

const usePackContents = ({ packId, packs }: PackNamesProps): NamePack | null => {
  const [pack, setPack] = useState<NamePack | null>(null);

  useEffect(() => {
    let live = true;
    void readNamesPack(packId)
      .then((next) => { if (live) setPack(next); })
      .catch(() => { if (live) setPack(null); });
    return () => { live = false; };
  }, [packId, packs]);

  return pack;
};

export { usePackContents };
