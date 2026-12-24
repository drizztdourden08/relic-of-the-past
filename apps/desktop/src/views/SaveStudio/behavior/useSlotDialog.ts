/* @layer renderer-components @kind hook */
import { useCallback, useState } from 'react';
import { useT, usePlatform } from '@drizztdourden08/brock-react';
import { SRAM_BYTES, validSramSlots } from '@rotp/game-core';
import { NO_DIALOG, SRAM_FILE_EXTENSIONS } from '../SaveStudio.constants';
import type { SlotDialog, SlotRef } from '../SaveStudio.type';
import { readProfileSlots } from './read-profile-slots';

const useSlotDialog = () => {
  const t = useT();
  const { filePicker } = usePlatform();
  const [dialog, setDialog] = useState<SlotDialog>(NO_DIALOG);

  const close = useCallback(() => setDialog(NO_DIALOG), []);

  const openImport = useCallback(async (target: SlotRef) => {
    const picked = await filePicker.pickFile({ extensions: SRAM_FILE_EXTENSIONS, anyType: 'mobile' });
    if (!picked) return;
    const { name, bytes } = picked;
    if (bytes.byteLength !== SRAM_BYTES) {
      setDialog({ type: 'invalid', detail: t('profiles:home.import.wrong-size', { name, bytes: bytes.byteLength, expected: SRAM_BYTES }) });
      return;
    }
    if (validSramSlots(bytes).length === 0) {
      setDialog({ type: 'invalid', detail: t('profiles:home.import.bad-checksum', { name }) });
      return;
    }
    const files = readProfileSlots(bytes).filter((entry) => entry.status === 'valid' || entry.status === 'mirror-only');
    if (files.length === 0) {
      setDialog({ type: 'invalid', detail: t('save-studio:import.no-files', { name }) });
      return;
    }
    setDialog({ type: 'import', target, source: { fileName: name, bytes, files } });
  }, [filePicker, t]);

  return { dialog, open: setDialog, openImport, close };
};

export { useSlotDialog };
