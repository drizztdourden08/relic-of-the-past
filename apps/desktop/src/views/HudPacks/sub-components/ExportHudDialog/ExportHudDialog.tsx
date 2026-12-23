/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Callout, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { Dialog } from '@drizztdourden08/tessera/composites';
import { useHudExport } from '../../behavior/useHudExport';
import type { HudPacksPanelProps } from '../../HudPacks.type';
import { HudFactsFields } from '../HudFactsFields';
import { ShipProblems } from '../ShipProblems';
import { TaskStatus } from '../TaskStatus';

const ExportHudDialog = (props: HudPacksPanelProps) => {
  const { host, onPanel } = props;
  const t = useT();
  const form = useHudExport(host, () => onPanel('closed'));
  const { sprites, problems } = form;

  return (
    <Dialog
      open
      size="lg"
      title={t('hud-editor:packs.export-title')}
      message={t('hud-editor:packs.export-message')}
      confirmLabel={t('hud-editor:packs.export-confirm')}
      cancelLabel={t('hud-editor:packs.back')}
      confirmDisabled={!form.ready}
      onConfirm={() => { void form.save(); }}
      onCancel={() => onPanel('list')}
    >
      <Stack gap="md">
        <ShipProblems problems={problems} onGoTo={form.goTo} onAddNotices={form.addNotices} />
        <HudFactsFields facts={form.facts} onChange={form.setFact} />
        {sprites.length > 0 && (
          <Callout tone="info" title={t('hud-editor:packs.sprites-title', { count: sprites.length })}>
            <Text>{t('hud-editor:packs.sprites-text')}</Text>
            <Text variant="caption" tone="muted">{sprites.join(', ')}</Text>
          </Callout>
        )}
        <Text variant="caption" tone="muted">{t('hud-editor:packs.writes', { name: form.fileName })}</Text>
        <TaskStatus notice={form.notice} />
      </Stack>
    </Dialog>
  );
};

export { ExportHudDialog };
