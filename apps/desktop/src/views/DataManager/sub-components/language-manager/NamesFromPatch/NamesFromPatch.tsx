/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Callout, Checkbox, Field, Select, Stack, Status, Text, TextInput } from '@drizztdourden08/tessera/primitives';
import { Dialog } from '@drizztdourden08/tessera/composites';
import { languageFamily } from '@rotp/languages';
import { useNamesFromPatch } from './behavior/useNamesFromPatch';
import type { NamesFromPatchProps } from './NamesFromPatch.type';

const NamesFromPatch = ({ open, sets, onClose, onSaved }: NamesFromPatchProps) => {
  const t = useT();
  const form = useNamesFromPatch({ open, onSaved });
  const { found, picked } = form;
  const bases = sets.filter((one) => one.origin !== 'patch' && languageFamily(one.base) !== null);
  const family = languageFamily(sets.find((one) => one.id === form.baseId)?.base ?? '');
  const patches = sets.filter((one) => one.origin === 'patch' && languageFamily(one.base) === family);

  return (
    <Dialog open={open} title={t('data-manager:names-packs.from-patch')} message={t('data-manager:names-from-patch.message')}
      confirmLabel={t('data-manager:package-names.save')} cancelLabel={t('data-manager:package-names.close')}
      confirmDisabled={!form.ready || form.busy} onConfirm={() => { void form.save(); }} onCancel={onClose}>
      <Stack gap="md">
        <Field label={t('data-manager:names-from-patch.base')}>
          <Select value={form.baseId ?? ''} onChange={(id) => form.setBaseId(id || null)}
            options={bases.map((one) => ({ value: one.id, label: one.name }))} />
        </Field>
        <Field label={t('data-manager:names-from-patch.patch')} hint={t('data-manager:names-from-patch.no-patch')}>
          <Select value={form.patchId ?? ''} onChange={(id) => form.setPatchId(id || null)}
            options={patches.map((one) => ({ value: one.id, label: one.name }))} />
        </Field>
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
      </Stack>
    </Dialog>
  );
};

export { NamesFromPatch };
