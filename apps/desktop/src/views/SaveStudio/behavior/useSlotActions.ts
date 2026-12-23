/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import type { SramSlot } from '@rotp/game-core';
import { commitSram, restoreSramBackup } from '@app/storage/sram-backups';
import type { SramBackup, SramBackupReason } from '@app/storage/sram-backups';
import type { ImportSource, SlotActions, SlotRef, SramChange, SramTaskParams } from '../SaveStudio.type';
import { exportSlot } from './export-slot';
import { readSramImage } from './read-sram-image';
import { slotChanges } from './slot-changes';
import { useSramTask } from './useSramTask';

const fileNumber = (slot: SramSlot): number => slot + 1;

const useSlotActions = (params: SramTaskParams): SlotActions => {
  const t = useT();
  const { busy, notice, setNotice, fail, run } = useSramTask(params);

  const commit = useCallback((target: SlotRef, reason: SramBackupReason, change: SramChange, done: string) => run(
    target.profileId,
    () => commitSram({ profileId: target.profileId, reason, slot: target.slot, change }),
    done,
  ), [run]);

  const createFile = useCallback((target: SlotRef, name: string) => commit(
    target, 'before-create', slotChanges.create(target.slot, name),
    t('save-studio:notice.created', { name, file: fileNumber(target.slot) }),
  ), [commit, t]);

  const renameFile = useCallback((target: SlotRef, name: string) => commit(
    target, 'before-rename', slotChanges.rename(target.slot, name), t('save-studio:notice.renamed', { name }),
  ), [commit, t]);

  const eraseFile = useCallback((target: SlotRef) => commit(
    target, 'before-erase', slotChanges.erase(target.slot), t('save-studio:notice.erased', { file: fileNumber(target.slot) }),
  ), [commit, t]);

  const duplicateFile = useCallback(async (source: SlotRef, target: SlotRef) => {
    const sameProfile = source.profileId === target.profileId;
    const image = sameProfile ? null : await readSramImage(source.profileId);
    if (!sameProfile && image === null) return fail(t('save-studio:notice.refused'));
    return commit(
      target, 'before-duplicate', slotChanges.copy(image, source.slot, target.slot),
      t('save-studio:notice.duplicated', { file: fileNumber(target.slot) }),
    );
  }, [commit, fail, t]);

  const importFile = useCallback((target: SlotRef, source: ImportSource, from: SramSlot) => commit(
    target, 'before-import', slotChanges.copy(source.bytes, from, target.slot),
    t('save-studio:notice.imported', { name: source.fileName, file: fileNumber(target.slot) }),
  ), [commit, t]);

  const restoreBackup = useCallback((profileId: string, backup: SramBackup) => run(
    profileId, () => restoreSramBackup(profileId, backup.id), t('save-studio:notice.restored'),
  ), [run, t]);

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

  const clearNotice = useCallback(() => setNotice(null), [setNotice]);

  return { busy, notice, clearNotice, createFile, renameFile, duplicateFile, eraseFile, importFile, exportFile, restoreBackup };
};

export { useSlotActions };
