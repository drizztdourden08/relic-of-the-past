/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useState } from 'react';
import { useCreateFlow } from '@app/hooks/useCreateFlow';
import { readyRomsOf } from '../../behavior/ready-roms-of';
import { useCopiedRace } from './useCopiedRace';
import { useOpenCreateOnce } from './useOpenCreateOnce';
import { useProfileLists } from './useProfileLists';
import type { UseProfileManagerParams } from './profile-manager.type';

const useProfileManager = ({ profiles, romStatuses, createFirst, onRefresh }: UseProfileManagerParams) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const { creating, start, cancel, select, listCollapsed, setListCollapsed, onBack } = useCreateFlow({ onSelect: setSelected });
  const { languages, msuPacks, settings } = useProfileLists(creating, selected);

  const readyRoms = readyRomsOf(romStatuses);
  const selectedProfile = profiles.find((p) => p.id === selected);

  useOpenCreateOnce(createFirst && readyRoms.length > 0, start);
  const { copiedRace, forgetCopied } = useCopiedRace(readyRoms.length > 0, start);

  useEffect(() => {
    if (selected === null) return;
    if (selectedProfile !== undefined) {
      if (pendingId === selected) setPendingId(null);
    } else if (pendingId !== selected) setSelected(null);
  }, [selected, selectedProfile, pendingId]);

  const finishCreating = useCallback((profileId: string) => {
    forgetCopied();
    setPendingId(profileId);
    select(profileId);
    onRefresh();
  }, [forgetCopied, onRefresh, select]);

  const startCreating = useCallback(() => {
    forgetCopied();
    start();
  }, [forgetCopied, start]);

  const stopCreating = useCallback(() => {
    forgetCopied();
    cancel();
  }, [forgetCopied, cancel]);

  return {
    selected, select,
    creating, startCreating, stopCreating, finishCreating, copiedRace,
    listCollapsed, setListCollapsed, onBack: onBack === undefined ? undefined : stopCreating,
    languages, msuPacks,
    settings,
    readyRoms,
    selectedProfile,
  };
};

export { useProfileManager };
