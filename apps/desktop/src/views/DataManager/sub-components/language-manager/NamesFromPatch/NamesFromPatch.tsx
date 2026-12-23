/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Callout, Checkbox, Field, Stack, Status, Text, TextInput } from '@drizztdourden08/tessera/primitives';
import { sameLanguage } from '@rotp/languages';
import { NamesPackDialog } from '../../NamesPackDialog';
import { SetSelectField } from '../../SetSelectField';
import { useNamesFromPatch } from './behavior/useNamesFromPatch';
import { DIALOG_TEXT } from './NamesFromPatch.constants';
import type { NamesFromPatchProps } from './NamesFromPatch.type';

const NamesFromPatch = ({ open, sets, onClose, onSaved }: NamesFromPatchProps) => {
  const t = useT();
  const form = useNamesFromPatch({ open, onSaved });
  const { found, picked } = form;
  const bases = sets.filter((one) => one.origin !== 'patch');
  const base = sets.find((one) => one.id === form.baseId);
  const patches = sets.filter((one) => one.origin === 'patch' && base !== undefined && sameLanguage(one.base, base.base));

  return (
    <NamesPackDialog open={open} text={DIALOG_TEXT} blocked={!form.ready || form.busy} reason={form.reason}
      question={form.question} onConfirm={form.save} onClose={onClose}>
      <SetSelectField sets={bases} label={t('data-manager:names-from-patch.base')} value={form.baseId} onChange={form.setBaseId} />
      <SetSelectField sets={patches} label={t('data-manager:names-from-patch.patch')} hint={t('data-manager:names-from-patch.no-patch')}
        value={form.patchId} onChange={form.setPatchId} />
      {found && (
        <Stack gap="xs">
          <Text variant="caption" tone="muted">
            {t('data-manager:names-from-patch.counts', { compared: found.compared, unread: found.unread })}
          </Text>
          {found.proposals.length === 0 && <Status tone="neutral">{t('data-manager:names-from-patch.none')}</Status>}
          {found.proposals.map((one) => (
            <Checkbox key={one.key} checked={picked.has(one.key)} onChange={(on) => form.toggle(one.key, on)}
              label={t('data-manager:names-from-patch.row', { from: one.from, to: one.to })}
              help={t(one.mixed ? 'data-manager:names-from-patch.row-mixed' : 'data-manager:names-from-patch.row-help',
                { label: one.label, seen: one.seen })} />
          ))}
        </Stack>
      )}
      <Field label={t('data-manager:package-names.pack-title')}>
        <TextInput value={form.title} onChange={(e) => form.setTitle(e.target.value)} />
      </Field>
      <Callout tone="info">{t('data-manager:package-names.only-names')}</Callout>
      {form.status && <Status tone="neutral">{form.status}</Status>}
    </NamesPackDialog>
  );
};

export { NamesFromPatch };
