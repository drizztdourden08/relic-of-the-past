/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, EmptyState, Icon, Inline, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { Dialog } from '@drizztdourden08/tessera/composites';
import { useImportedHuds } from '@app/hud-layout-editing/useImportedHuds';
import { useHudShelf } from '../../behavior/useHudShelf';
import type { HudPacksPanelProps } from '../../HudPacks.type';
import { ImportedHudRow } from '../ImportedHudRow';
import { TaskStatus } from '../TaskStatus';

const ImportedHudsDialog = (props: HudPacksPanelProps) => {
  const { host, onPanel } = props;
  const t = useT();
  const { huds, describe } = useImportedHuds(host.draft.layouts);
  const shelf = useHudShelf(host);
  const close = () => onPanel('closed');

  return (
    <Dialog
      open
      size="lg"
      title={t('hud-editor:packs.title')}
      message={t('hud-editor:packs.message')}
      confirmLabel={t('hud-editor:packs.close')}
      hideCancel
      onConfirm={close}
      onCancel={close}
    >
      <Stack gap="md">
        <Inline gap="sm" align="center" wrap>
          <Button variant="secondary" size="sm" disabled={shelf.busy} icon={<Icon name="download" />} onClick={() => { void shelf.importFile(); }}>
            {t('hud-editor:packs.import')}
          </Button>
          <Button variant="secondary" size="sm" disabled={shelf.busy || host.layout.builtIn} icon={<Icon name="package" />} onClick={() => onPanel('export')}>
            {t('hud-editor:packs.export')}
          </Button>
        </Inline>
        {host.layout.builtIn && <Text variant="caption" tone="muted">{t('hud-editor:packs.export-needs-own')}</Text>}
        <TaskStatus notice={shelf.notice} />
        {huds.length === 0 && <EmptyState message={t('hud-editor:packs.none')} />}
        <Stack gap="xs">
          {huds.map((hud) => (
            <ImportedHudRow
              key={hud.summary.id}
              hud={hud}
              about={describe(hud.summary.layoutId) ?? ''}
              open={hud.summary.layoutId === host.layout.id}
              busy={shelf.busy}
              fromHookshop={shelf.isInstalled(hud.summary.id)}
              copyRefusal={shelf.refusalOf(hud)}
              onOpen={() => { host.actions.open(hud.layout); close(); }}
              onCopy={() => { void shelf.copy(hud); }}
              onDelete={() => { void shelf.remove(hud); }}
            />
          ))}
        </Stack>
      </Stack>
    </Dialog>
  );
};

export { ImportedHudsDialog };
