/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { getPlatform } from '@drizztdourden08/brock-react';
import { RNAMES_EXTENSION, readNamePack } from '@rotp/languages';
import { keepNamesPack } from '@app/storage/names-packs-store';
import { usePackWork, useReplaceQuestion } from '../pack-work';

const useNamesPackImport = (onImported: (id: string) => void) => {
  const { busy, status, run } = usePackWork();
  const { ask, question } = useReplaceQuestion();

  const start = useCallback(() => run(async () => {
    const picked = await getPlatform().filePicker.pickFile({ extensions: [RNAMES_EXTENSION], anyType: 'mobile' });
    if (!picked) return null;
    const { pack, license } = await readNamePack(picked.bytes);
    const id = await keepNamesPack(pack, ask, license);
    if (id !== null) onImported(id);
    return null;
  }), [run, ask, onImported]);

  return { start, busy, error: status, question };
};

export { useNamesPackImport };
