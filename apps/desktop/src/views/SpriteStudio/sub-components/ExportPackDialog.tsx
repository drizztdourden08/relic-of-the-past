/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { CheckList, DialogShell } from '@drizztdourden08/tessera/composites';
import { Box, Button, Checkbox, Field, Stack, Text, Textarea } from '@drizztdourden08/tessera/primitives';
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
  const state = (ok: boolean) => (ok ? ('pass' as const) : ('fail' as const));
  const checks = [
    { id: 'size', label: t('views-sprite-studio:check.size'), state: state(true) },
    { id: 'colors', label: t('views-sprite-studio:check.colors'), state: state(form.inRange) },
    { id: 'left', label: t('views-sprite-studio:check.left'), detail: t('views-sprite-studio:check.leftDetail', { count: form.untouched }), state: state(true) },
    { id: 'texts', label: t('views-sprite-studio:check.texts'), state: state(form.filled) },
  ];
  const run = (send: typeof host.exportPack) => {
    void send(form.request).then((done) => { if (done) onClose(); });
  };

  return (
    <DialogShell
      open
      size="lg"
      steady
      onClose={onClose}
      title={t('views-sprite-studio:export.title', { name: pack.name })}
      headerExtra={<Text variant="caption" tone="muted" mono>{SPRITE_PACK_EXTENSION}</Text>}
      actions={(
        <>
          <Text variant="caption" tone="muted" className="sprite-studio__footer-note">{t(sharePack ? 'views-sprite-studio:export.shareNote' : 'views-sprite-studio:export.shareLater')}</Text>
          <Button variant="ghost" onClick={onClose}>{t('views-sprite-studio:action.cancel')}</Button>
          <Button variant="secondary" disabled={!sharePack || !form.canShare} onClick={() => sharePack && run(sharePack)}>
            {t('views-sprite-studio:export.share')}
          </Button>
          <Button variant="primary" disabled={!form.canExport} onClick={() => run(host.exportPack)}>{t('views-sprite-studio:export.file')}</Button>
        </>
      )}
    >
      <Box className="sprite-studio__dialog">
        <Stack gap="md">
          <PackTextFields fields={FIELDS} values={form.fields} onChange={form.setField} />
          <Field label={t('views-sprite-studio:field.description')}>
            <Textarea
              rows={4}
              value={form.fields.description}
              maxLength={SPRITE_PACK_TEXT_LIMITS.description}
              onChange={(event) => form.setField('description', event.currentTarget.value)}
            />
          </Field>
          <PreviewField previews={form.previewList.previews} full={form.previewList.full} onAdd={() => void form.previewList.add()} onRemove={form.previewList.remove} />
        </Stack>
        <Stack gap="md">
          <StudioSection title={t('views-sprite-studio:export.contents')}>
            <ExportTable rows={form.rows} />
          </StudioSection>
          <StudioSection title={t('views-sprite-studio:export.ready')}>
            <CheckList label={t('views-sprite-studio:export.ready')} checks={checks} compact />
            <Checkbox checked={form.ownWork} onChange={form.setOwnWork} label={t('views-sprite-studio:check.own')} help={t('views-sprite-studio:check.ownDetail')} />
          </StudioSection>
        </Stack>
      </Box>
    </DialogShell>
  );
};

export { ExportPackDialog };
