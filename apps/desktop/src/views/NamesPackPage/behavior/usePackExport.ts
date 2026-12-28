/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { getPlatform, useT } from '@drizztdourden08/brock-react';
import { RNAMES_EXTENSION } from '@rotp/languages';
import { exportNamesPack } from '@app/storage/names-packs-store';
import { usePackWork } from '../../DataManager/sub-components/pack-work';

const usePackExport = (packId: string, save: () => Promise<boolean>) => {
  const t = useT();
  const { busy, status, run } = usePackWork();

  const exportPack = useCallback(() => run(async () => {
    if (!(await save())) return null;
    const name = `${packId}.${RNAMES_EXTENSION}`;
    const bytes = await exportNamesPack(packId);
    const result = await getPlatform().filePicker.saveFile({ name, bytes, extensions: [RNAMES_EXTENSION] });
    return result.saved ? t('data-manager:name-layers.exported', { name: result.name ?? name }) : result.error ?? null;
  }), [run, packId, save, t]);

  return { exporting: busy, exportStatus: status, exportPack };
};

export { usePackExport };
