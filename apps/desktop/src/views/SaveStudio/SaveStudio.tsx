/* @layer renderer-components @kind component */
import { useCallback, useMemo, useState } from 'react';
import { EmptyState } from '@drizztdourden08/tessera/primitives';
import { ListDetailLayout } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import { LIST_STORAGE_KEY, LIST_WIDTH } from './SaveStudio.constants';
import { findSlot } from './behavior/find-slot';
import { useRunningLock } from './behavior/useRunningLock';
import { useSlotActions } from './behavior/useSlotActions';
import { useSlotBackups } from './behavior/useSlotBackups';
import { useSlotDialog } from './behavior/useSlotDialog';
import { useSlotLibrary } from './behavior/useSlotLibrary';
import { useStudioSession } from './behavior/useStudioSession';
import { LeaveDialog } from './sub-components/LeaveDialog';
import { SaveAskDialog } from './sub-components/SaveAskDialog';
import { SlotDialogs } from './sub-components/SlotDialogs';
import { SlotList } from './sub-components/SlotList';
import { SlotWorkArea } from './sub-components/SlotWorkArea';
import { StudioFrame } from './sub-components/StudioFrame';
import type { SaveStudioProps, SlotMove, SlotRef } from './SaveStudio.type';
import './SaveStudio.css';

const SaveStudio = ({ profiles, isGameRunning, runningProfileId }: SaveStudioProps) => {
  const t = useT();
  const [selected, setSelected] = useState<SlotRef | null>(null);
  const { isLocked } = useRunningLock({ isGameRunning, runningProfileId });
  const { groups, images, loading, version, refresh } = useSlotLibrary({ profiles, isGameRunning, isLocked });
  const actions = useSlotActions({ isLocked, onChanged: refresh });
  const { dialog, open, openImport, close } = useSlotDialog();
  const { backups } = useSlotBackups(selected?.profileId ?? null, version);
  const found = useMemo(() => findSlot(groups, selected), [groups, selected]);
  const { clearNotice, saveFile } = actions;

  const pick = useCallback(({ target, create }: SlotMove) => {
    clearNotice();
    setSelected(target);
    if (create) open({ type: 'create', target });
  }, [clearNotice, open]);

  const locked = selected !== null && isLocked(selected.profileId);
  const { session, guard, move, save, ask, live } = useStudioSession({ images, selected, locked, saveFile, onMove: pick });

  const listContainers = [{
    title: t('save-studio:list.title'),
    content: (
      <SlotList
        groups={groups}
        loading={loading}
        selected={selected}
        onSelect={(target) => move({ target, create: false })}
        onCreate={(target) => move({ target, create: true })}
      />
    ),
  }];

  return (
    <StudioFrame>
      <ListDetailLayout
        listWidth={LIST_WIDTH}
        listShowTitle={false}
        listContainers={listContainers}
        detail={found === null ? undefined : (
          <SlotWorkArea
            found={found}
            backups={backups}
            actions={actions}
            session={session}
            live={live}
            onSave={save}
            onDialog={open}
            onImport={openImport}
          />
        )}
        emptyDetail={<EmptyState message={t('save-studio:detail.empty')} />}
        detailScroll={false}
        storageKey={LIST_STORAGE_KEY}
        listLabel={t('save-studio:list.title')}
        detailLabel={t('save-studio:studio.title')}
      />
      <LeaveDialog guard={guard} />
      <SaveAskDialog ask={ask} />
      <SlotDialogs dialog={dialog} groups={groups} actions={actions} onClose={close} />
    </StudioFrame>
  );
};

export { SaveStudio };
