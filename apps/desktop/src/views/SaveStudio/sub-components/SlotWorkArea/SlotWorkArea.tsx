/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { Callout, Tabs } from '@drizztdourden08/tessera/primitives';
import { StudioLayout } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import { STUDIO_EDITOR_MIN_WIDTH, StudioPane } from '@app/studio';
import { SIDE_PANEL } from '../../SaveStudio.constants';
import { usePaneActions } from '../../behavior/usePaneActions';
import { useStudioTabs } from '../../behavior/useStudioTabs';
import { useOpenFlag } from '../../behavior/useOpenFlag';
import { DraftStatus } from './sub-components/DraftStatus';
import { PresetsLayer } from './sub-components/PresetsLayer';
import { SidePanelBody } from './sub-components/SidePanelBody';
import { SlotBody } from './sub-components/SlotBody';
import type { SlotWorkAreaProps } from './SlotWorkArea.type';

const SlotWorkArea = ({ found, backups, actions, session, onSave, onDialog, onImport }: SlotWorkAreaProps) => {
  const t = useT();
  const { profile, locked } = found.group;
  const { busy, notice } = actions;
  const { draft, warnings, pending } = session;
  const presets = useOpenFlag();
  const { tabs, activeTab, Body, focus, open, goTo, tabOf } = useStudioTabs(warnings, draft !== null);
  const paneActions = usePaneActions({ found, actions, session, onSave, onPresets: presets.show });

  const toolbar = useMemo(() => [{
    id: 'section',
    label: t('save-studio:toolbar.section'),
    content: <Tabs tabs={tabs} activeTab={activeTab} onTabChange={open} hideZero />,
  }], [t, tabs, activeTab, open]);

  const side = (
    <SidePanelBody
      session={session}
      backups={backups}
      locked={locked}
      busy={busy}
      onRestore={(backup) => onDialog({ type: 'restore', profileId: profile.id, backup })}
      onGoTo={goTo}
    />
  );

  return (
    <>
      <StudioPane
        label={t('save-studio:studio.title')}
        actions={paneActions}
        status={<DraftStatus pending={pending} warnings={warnings.length} notice={notice} />}
        banner={locked ? <Callout tone="warning" title={t('save-studio:lock.title')}>{t('save-studio:lock.message')}</Callout> : undefined}
      >
        <StudioLayout
          editorLabel={t('save-studio:studio.editor')}
          compactToolbar
          editorMinWidth={STUDIO_EDITOR_MIN_WIDTH}
          toolbar={toolbar}
          end={{ ...SIDE_PANEL, title: t('save-studio-changes:panel.title'), content: side }}
        >
          <SlotBody
            found={found}
            actions={actions}
            session={session}
            Body={Body}
            focus={focus}
            onGoTo={goTo}
            tabOf={tabOf}
            onDialog={onDialog}
            onImport={onImport}
          />
        </StudioLayout>
      </StudioPane>
      <PresetsLayer open={presets.open} session={session} locked={locked} onClose={presets.hide} />
    </>
  );
};

export { SlotWorkArea };
