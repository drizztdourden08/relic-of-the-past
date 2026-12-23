/* @layer renderer-components @kind component */
import { Callout, Text } from '@drizztdourden08/tessera/primitives';
import { DateText, Dialog } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import { findSlot } from '../../../behavior/find-slot';
import type { ConfirmDialogsProps } from '../SlotDialogs.type';

const ConfirmDialogs = ({ dialog, groups, onErase, onRestore, onClose }: ConfirmDialogsProps) => {
  const t = useT();

  if (dialog.type === 'erase') {
    const found = findSlot(groups, dialog.target);
    return (
      <Dialog
        open
        variant="danger"
        title={t('save-studio:dialog.erase.title', { file: dialog.target.slot + 1 })}
        message={t('save-studio:dialog.erase.message', {
          name: found?.entry.name ?? t('save-studio:slot.empty'), profile: found?.group.profile.name ?? '',
        })}
        confirmLabel={t('save-studio:dialog.erase.confirm')}
        cancelLabel={t('save-studio:dialog.cancel')}
        onConfirm={() => onErase(dialog.target)}
        onCancel={onClose}
      />
    );
  }

  if (dialog.type === 'restore') {
    const profile = groups.find((group) => group.profile.id === dialog.profileId)?.profile.name ?? '';
    return (
      <Dialog
        open
        title={t('save-studio:dialog.restore.title')}
        message={t('save-studio:dialog.restore.message', { profile })}
        confirmLabel={t('save-studio:dialog.restore.confirm')}
        cancelLabel={t('save-studio:dialog.cancel')}
        onConfirm={onRestore}
        onCancel={onClose}
      >
        <Text variant="caption" tone="muted"><DateText value={dialog.backup.savedAt} format="datetime" /></Text>
      </Dialog>
    );
  }

  if (dialog.type === 'invalid') {
    return (
      <Dialog
        open
        title={t('profiles:home.invalid-dialog.title')}
        message=""
        confirmLabel={t('profiles:home.invalid-dialog.ok')}
        hideCancel
        onConfirm={onClose}
        onCancel={onClose}
      >
        <Callout tone="danger">{dialog.detail}</Callout>
      </Dialog>
    );
  }

  return null;
};

export { ConfirmDialogs };
