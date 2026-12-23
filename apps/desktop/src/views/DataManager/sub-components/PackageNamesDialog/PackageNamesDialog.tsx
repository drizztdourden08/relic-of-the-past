/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Callout, Checkbox, Field, Inline, RadioGroup, Select, Stack, Status, Tag, Text, TextInput } from '@drizztdourden08/tessera/primitives';
import { packLanguageOf } from '@rotp/languages';
import type { PackScope } from '@rotp/languages';
import { NamesPackDialog } from '../NamesPackDialog';
import { SetSelectField } from '../SetSelectField';
import { usePackageNames } from './behavior/usePackageNames';
import { DIALOG_TEXT } from './PackageNamesDialog.constants';
import type { PackageNamesDialogProps } from './PackageNamesDialog.type';

const PackageNamesDialog = ({ open, sets, initialSetId, onClose, onSaved }: PackageNamesDialogProps) => {
  const t = useT();
  const form = usePackageNames({ open, initialSetId, onSaved });
  const { set, extraSets, counts, scope, busy, ready } = form;
  const others = sets.filter((one) => one.id !== form.setId && !extraSets.some((extra) => extra.id === one.id));
  const scopes: { value: PackScope; label: string }[] = [
    { value: 'changed', label: t('data-manager:package-names.scope-changed', { count: counts.changed }) },
    { value: 'all', label: t('data-manager:package-names.scope-all', { count: counts.all }) },
  ];

  return (
    <NamesPackDialog open={open} text={DIALOG_TEXT} blocked={!ready || busy} reason={form.reason} question={form.question} onConfirm={form.exportFile} onClose={onClose}>
      <SetSelectField label={t('data-manager:package-names.source')} value={form.setId} sets={sets} onChange={form.setSetId} />
      <Field label={t('data-manager:package-names.pack-title')}>
        <TextInput value={form.title} onChange={(e) => form.setTitle(e.target.value)} />
      </Field>
      <RadioGroup value={scope} options={scopes} onChange={form.setScope} direction="vertical"
        label={t('data-manager:package-names.scope')} />
      {counts.own > 0 && (
        <Checkbox checked={form.includeOwn} onChange={form.setIncludeOwn}
          label={t('data-manager:package-names.own', { count: counts.own })} />
      )}
      <Field label={t('data-manager:package-names.languages')}>
        <Stack gap="sm">
          <Inline gap="xs" wrap>
            {set && <Tag>{packLanguageOf(set)?.label ?? set.base}</Tag>}
            {extraSets.map((extra) => (
              <Tag key={extra.id} onRemove={() => form.removeSet(extra.id)}>{extra.name}</Tag>
            ))}
          </Inline>
          {others.length > 0 && (
            <Select value="" placeholder={t('data-manager:package-names.add-set')} onChange={(id) => { if (id) form.addSet(id); }}
              options={others.map((one) => ({ value: one.id, label: one.name }))} />
          )}
        </Stack>
      </Field>
      <Callout tone="info">{t('data-manager:package-names.only-names')}</Callout>
      <Inline gap="sm" align="center" wrap>
        <Text variant="caption" tone="muted">{t('data-manager:package-names.writes', { name: form.fileName })}</Text>
        <Button variant="secondary" size="sm" disabled={!ready || busy} onClick={() => { void form.saveToApp(); }}>
          {t('data-manager:package-names.save')}
        </Button>
        {form.status && <Status tone="neutral">{form.status}</Status>}
      </Inline>
    </NamesPackDialog>
  );
};

export { PackageNamesDialog };
