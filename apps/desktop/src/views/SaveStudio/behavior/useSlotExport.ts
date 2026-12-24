/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import type { SlotExportParams, SlotRef } from '../SaveStudio.type';
import { exportSlot } from './export-slot';
import { readSramImage } from './read-sram-image';

const useSlotExport = ({ fail, setNotice }: SlotExportParams) => {
  const t = useT();

  const exportFile = useCallback(async (source: SlotRef, name: string | null) => {
    const image = await readSramImage(source.profileId);
    const result = image === null ? null : await exportSlot(image, source.slot, name);
    if (result === null) {
      fail(t('save-studio:notice.refused'));
      return;
    }
    if (result.saved) setNotice({ ok: true, message: t('save-studio:notice.exported', { name: result.name }) });
    else setNotice({ ok: result.error === null, message: result.error ?? t('save-studio:notice.export-cancelled') });
  }, [fail, setNotice, t]);

  return { exportFile };
};

export { useSlotExport };
