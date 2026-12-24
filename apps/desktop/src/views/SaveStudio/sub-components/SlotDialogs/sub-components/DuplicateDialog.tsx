/* @layer renderer-components @kind component */
import { Callout, Field, Select, Stack } from '@drizztdourden08/tessera/primitives';
import { Dialog } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import { useDuplicateTarget } from '../behavior/useDuplicateTarget';
import type { DuplicateDialogProps } from '../SlotDialogs.type';

const DuplicateDialog = ({ source, groups, onDuplicate, onClose }: DuplicateDialogProps) => {
  const t = useT();
  const { group, target, chosen, profileOptions, slotOptions, pickProfile, pickSlot } = useDuplicateTarget(source, groups);

  return (
    <Dialog
      open
      title={t('save-studio:dialog.duplicate.title', { file: source.slot + 1 })}
      message={t('save-studio:dialog.duplicate.message')}
      confirmLabel={t('save-studio:dialog.duplicate.confirm')}
      cancelLabel={t('save-studio:dialog.cancel')}
      confirmDisabled={target === null}
      onConfirm={() => { if (target) onDuplicate(target); }}
      onCancel={onClose}
    >
      {group === null ? <Callout tone="warning">{t('save-studio:dialog.duplicate.no-target')}</Callout> : (
        <Stack gap="sm">
          <Field label={t('save-studio:dialog.duplicate.profile')}>
            <Select value={group.profile.id} options={profileOptions} onChange={pickProfile} />
          </Field>
          <Field label={t('save-studio:dialog.duplicate.file')}>
            <Select value={chosen === null ? '' : String(chosen.slot)} options={slotOptions} onChange={pickSlot} />
          </Field>
          {chosen !== null && chosen.status !== 'empty' && (
            <Callout tone="warning">
              {t(chosen.status === 'damaged' ? 'save-studio:dialog.replace-damaged' : 'save-studio:dialog.replace', { file: chosen.slot + 1 })}
            </Callout>
          )}
        </Stack>
      )}
    </Dialog>
  );
};

export { DuplicateDialog };
