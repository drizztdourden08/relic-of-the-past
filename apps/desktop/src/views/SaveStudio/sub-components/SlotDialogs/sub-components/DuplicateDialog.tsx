/* @layer renderer-components @kind component */
import { useMemo, useState } from 'react';
import { Callout, Field, Select, Stack } from '@drizztdourden08/tessera/primitives';
import { Dialog } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import { slotOfValue } from '../../../behavior/slot-of-value';
import type { DuplicateDialogProps } from '../SlotDialogs.type';

const DuplicateDialog = ({ source, groups, onDuplicate, onClose }: DuplicateDialogProps) => {
  const t = useT();
  const writable = useMemo(() => groups.filter(({ locked }) => !locked), [groups]);
  const first = writable.find(({ profile }) => profile.id === source.profileId) ?? writable[0] ?? null;
  const [profileId, setProfileId] = useState<string | null>(first?.profile.id ?? null);
  const [picked, setPicked] = useState<string | null>(null);

  const group = writable.find(({ profile }) => profile.id === profileId) ?? null;
  const targets = useMemo(
    () => (group?.slots ?? []).filter(({ slot }) => group?.profile.id !== source.profileId || slot !== source.slot),
    [group, source],
  );
  const chosen = targets.find(({ slot }) => String(slot) === picked)
    ?? targets.find(({ status }) => status === 'empty') ?? targets[0] ?? null;
  const target = group && chosen ? { profileId: group.profile.id, slot: chosen.slot } : null;

  const profileOptions = useMemo(() => writable.map(({ profile }) => ({ value: profile.id, label: profile.name })), [writable]);
  const slotOptions = useMemo(() => targets.map(({ slot, name }) => ({
    value: String(slot),
    label: name === null
      ? t('save-studio:slot.option-empty', { file: slot + 1 })
      : t('save-studio:slot.option', { file: slot + 1, name }),
  })), [targets, t]);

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
            <Select
              value={group.profile.id}
              options={profileOptions}
              onChange={(next) => { setProfileId(next); setPicked(null); }}
            />
          </Field>
          <Field label={t('save-studio:dialog.duplicate.file')}>
            <Select
              value={chosen === null ? '' : String(chosen.slot)}
              options={slotOptions}
              onChange={(next) => setPicked(slotOfValue(next) === null ? null : next)}
            />
          </Field>
          {chosen !== null && chosen.status !== 'empty' && (
            <Callout tone="warning">{t('save-studio:dialog.replace', { file: chosen.slot + 1 })}</Callout>
          )}
        </Stack>
      )}
    </Dialog>
  );
};

export { DuplicateDialog };
