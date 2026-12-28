/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { CheckList, DialogShell } from '@drizztdourden08/tessera/composites';
import { Button, Checkbox, Field, Stack, Text, Textarea } from '@drizztdourden08/tessera/primitives';
import { SPRITE_PACK_EXTENSION, SPRITE_PACK_TEXT_LIMITS } from '@rotp/hub-contracts';
import { StudioSection } from '@app/studio';
import { useExportForm } from '../behavior/useExportForm';
import type { ExportPackDialogProps } from './ExportPackDialog.type';
import { ExportTable } from './ExportTable';
import { PackTextFields } from './PackTextFields';
import { PreviewField } from './PreviewField';

const FIELDS = ['name', 'author', 'version', 'license'] as const;

const ExportPackDialog = ({ pack, entries, host, onClose }: ExportPackDialogProps) => {
  const t = useT();
  const form = useExportForm(pack, entries);
  const { sharePack } = host;
  const state = (ok: boolean) => (ok ? 'pass' : 'fail');
  const filled = FIELDS.every((field) => field === 'version' || form.fields[field].trim() !== '');
  const checks = [
    { id: 'size', label: t('views-sprite-studio:check.size'), state: 'pass' as const },
    { id: 'colors', label: t('views-sprite-studio:check.colors'), state: state(form.inRange) },
    { id: 'texts', label: t('views-sprite-studio:check.texts'), state: state(filled) },
    { id: 'own', label: t('views-sprite-studio:check.own'), detail: t('views-sprite-studio:check.ownDetail'), state: form.ownWork ? ('pass' as const) : ('warn' as const) },
  ];
  const run = (send: typeof host.exportPack) => {
    void send(form.request).then(onClose);
  };

  return (
    <DialogShell
      open
      size="lg"
      onClose={onClose}
      title={t('views-sprite-studio:export.title', { name: pack.name })}
      headerExtra={<Text variant="caption" tone="muted" mono>{SPRITE_PACK_EXTENSION}</Text>}
      actions={(
        <>
          <Button variant="ghost" onClick={onClose}>{t('views-sprite-studio:action.cancel')}</Button>
          <Button variant="secondary" disabled={!sharePack || !form.canShare} onClick={() => sharePack && run(sharePack)}>
            {t('views-sprite-studio:export.share')}
          </Button>
          <Button variant="primary" disabled={!form.canExport} onClick={() => run(host.exportPack)}>{t('views-sprite-studio:export.file')}</Button>
        </>
      )}
    >
      <Stack gap="lg" className="sprite-studio__dialog">
        <PackTextFields fields={FIELDS} values={form.fields} onChange={form.setField} />
        <Field label={t('views-sprite-studio:field.description')}>
          <Textarea
            rows={3}
            value={form.fields.description}
            maxLength={SPRITE_PACK_TEXT_LIMITS.description}
            onChange={(event) => form.setField('description', event.currentTarget.value)}
          />
        </Field>
        <PreviewField previews={form.previewList.previews} full={form.previewList.full} onAdd={() => void form.previewList.add()} onRemove={form.previewList.remove} />
        <StudioSection title={t('views-sprite-studio:export.contents')}>
          <ExportTable pack={pack} entries={entries} />
        </StudioSection>
        <StudioSection title={t('views-sprite-studio:export.ready')}>
          <Stack gap="sm">
            <CheckList label={t('views-sprite-studio:export.ready')} checks={checks} compact />
            <Checkbox checked={form.ownWork} onChange={form.setOwnWork} label={t('views-sprite-studio:check.own')} help={t('views-sprite-studio:check.ownDetail')} />
          </Stack>
        </StudioSection>
        <Text variant="caption" tone="muted">{t('views-sprite-studio:export.shareNote')}</Text>
      </Stack>
    </DialogShell>
  );
};

export { ExportPackDialog };
