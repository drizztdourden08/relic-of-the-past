/* @layer renderer-components @kind component */
import { Stack } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { StudioPanelContent, StudioSection } from '@app/studio';
import { BackupList } from '../../BackupList';
import { ChangesPanel } from '../../ChangesPanel';
import type { SidePanelBodyProps } from '../SlotWorkArea.type';

const SidePanelBody = ({ session, backups, locked, busy, onRestore, onGoTo }: SidePanelBodyProps) => {
  const t = useT();
  const { draft, readOnly, warnings, change, revert } = session;

  return (
    <StudioPanelContent>
      <Stack gap="md">
        {draft !== null && (
          <ChangesPanel
            changes={draft.log}
            warnings={warnings}
            readOnly={readOnly}
            onRevert={revert}
            onClear={change}
            onGoTo={onGoTo}
          />
        )}
        <StudioSection title={t('save-studio:backups.title')}>
          <BackupList backups={backups} locked={locked} busy={busy} onRestore={onRestore} />
        </StudioSection>
      </Stack>
    </StudioPanelContent>
  );
};

export { SidePanelBody };
