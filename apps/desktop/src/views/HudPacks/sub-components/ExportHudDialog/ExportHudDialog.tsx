/* @layer renderer-components @kind component */
import { useT, useText } from '@drizztdourden08/brock-react';
import { Callout, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { Dialog } from '@drizztdourden08/tessera/composites';
import { creditText } from '@app/hud/hud-copy/credit-text';
import { useHudExport } from '../../behavior/useHudExport';
import type { HudPacksCheckedProps } from '../../HudPacks.type';
import { HudFactsFields } from '../HudFactsFields';
import { ShipCheckList } from '../ShipCheckList';
import { TaskStatus } from '../TaskStatus';

const ExportHudDialog = (props: HudPacksCheckedProps) => {
  const { host: { layout: { credit } }, onPanel } = props;
  const t = useT();
  const text = useText();
  const form = useHudExport(props);
  const { sprites, left } = form;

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
        <ShipCheckList rows={form.rows} fixes={form.fixes} />
        <HudFactsFields facts={form.facts} onChange={form.setFact} />
        {credit && <Text variant="caption" tone="muted">{text(creditText(credit))}</Text>}
        {sprites.length > 0 && (
          <Callout tone="info" title={t('hud-editor:packs.sprites-title', { count: sprites.length })}>
            <Text>{t('hud-editor:packs.sprites-text')}</Text>
            <Text variant="caption" tone="muted">{sprites.join(', ')}</Text>
          </Callout>
        )}
        <Text variant="caption" tone="muted">
          {left === 0 ? t('hud-editor:packs.writes', { name: form.fileName }) : t('hud-editor:ship.export-off', { count: left })}
        </Text>
        <TaskStatus notice={form.notice} />
      </Stack>
    </Dialog>
  );
};

export { ExportHudDialog };
