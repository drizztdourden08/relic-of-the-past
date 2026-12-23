/* @layer renderer-components @kind hook */
import { useCallback, useState } from 'react';
import { getPlatform } from '@drizztdourden08/brock-react';
import { RNAMES_EXTENSION } from '@rotp/languages';
import { importNamesPack } from '@app/storage/names-packs-store';

const useNamesPackImport = (onImported: (id: string) => void) => {
  const [importError, setImportError] = useState<string | null>(null);

  const importPack = useCallback(async (): Promise<void> => {
    setImportError(null);
    try {
      const picked = await getPlatform().filePicker.pickFile({ extensions: [RNAMES_EXTENSION], anyType: 'mobile' });
      if (!picked) return;
      const { id } = await importNamesPack(picked.bytes);
      onImported(id);
    } catch (err) {
      setImportError(err instanceof Error ? err.message : String(err));
    }
  }, [onImported]);

  return { importPack, importError };
};

export { useNamesPackImport };
