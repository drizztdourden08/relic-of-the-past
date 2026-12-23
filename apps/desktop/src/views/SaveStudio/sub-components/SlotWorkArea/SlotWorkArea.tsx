/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { Callout, Tabs, Text } from '@drizztdourden08/tessera/primitives';
import { StudioLayout } from '@drizztdourden08/tessera/composites';
import { useT, useText } from '@drizztdourden08/brock-react';
import { STUDIO_EDITOR_MIN_WIDTH, StudioPane, StudioPanelContent } from '@app/studio';
import type { StudioActionGroup } from '@app/studio';
import { BACKUPS_PANEL } from '../../SaveStudio.constants';
import { FILE_TAB_ID, STUDIO_TABS } from '../../SaveStudio.wiring';
import { BackupList } from '../BackupList';
import { FileTab } from '../FileTab';
import type { SlotWorkAreaProps } from './SlotWorkArea.type';

const SlotWorkArea = ({ found, backups, actions, onDialog, onImport }: SlotWorkAreaProps) => {
  const t = useT();
  const text = useText();
  const { group, entry } = found;
  const { profile, locked } = group;
  const { busy, notice, exportFile, renameFile } = actions;
  const target = useMemo(() => ({ profileId: profile.id, slot: entry.slot }), [profile.id, entry.slot]);
  const holdsFile = entry.facts !== null;

  const paneActions = useMemo<StudioActionGroup[]>(() => [{
    id: 'file',
    label: t('save-studio:actions.file'),
    actions: [{
      id: 'export',
      label: t('save-studio:actions.export'),
      disabled: busy || !holdsFile,
      onSelect: () => exportFile(target, entry.name),
    }],
  }], [t, busy, holdsFile, exportFile, target, entry.name]);

  const tabs = useMemo(
    () => [...STUDIO_TABS].sort((a, b) => a.order - b.order).map(({ id, label }) => ({ id, label: text(label) })),
    [text],
  );

  const toolbar = useMemo(() => [{
    id: 'section',
    label: t('save-studio:toolbar.section'),
    content: <Tabs tabs={tabs} activeTab={FILE_TAB_ID} onTabChange={() => undefined} />,
  }], [t, tabs]);

  return (
    <StudioPane
      label={t('save-studio:studio.title')}
      actions={paneActions}
      status={notice && <Text variant="caption" tone={notice.ok ? 'muted' : 'danger'} role="status">{notice.message}</Text>}
      banner={locked ? <Callout tone="warning" title={t('save-studio:lock.title')}>{t('save-studio:lock.message')}</Callout> : undefined}
    >
      <StudioLayout
        editorLabel={t('save-studio:studio.editor')}
        compactToolbar
        editorMinWidth={STUDIO_EDITOR_MIN_WIDTH}
        toolbar={toolbar}
        end={{
          ...BACKUPS_PANEL,
          title: t('save-studio:backups.title'),
          content: (
            <StudioPanelContent>
              <BackupList
                backups={backups}
                locked={locked}
                busy={busy}
                onRestore={(backup) => onDialog({ type: 'restore', profileId: profile.id, backup })}
              />
            </StudioPanelContent>
          ),
        }}
      >
        <FileTab
          profileName={profile.name}
          entry={entry}
          locked={locked}
          busy={busy}
          onRename={(name) => { void renameFile(target, name); }}
          onCreate={() => onDialog({ type: 'create', target })}
          onDuplicate={() => onDialog({ type: 'duplicate', source: target })}
          onImport={() => onImport(target)}
          onErase={() => onDialog({ type: 'erase', target })}
        />
      </StudioLayout>
    </StudioPane>
  );
};

export { SlotWorkArea };
