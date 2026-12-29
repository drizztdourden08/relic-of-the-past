/* @layer renderer-appshell @kind hook */
import { useState, useCallback, useEffect } from 'react';
import { useProfiles, useProfilesStore } from '@drizztdourden08/brock-react';
import type { CreateProfileOptions, CreateProfileResult } from '@app/profiles/types';
import { runCreateProfileFlow } from './create-profile-flow';
import { discardProfile } from './discard-profile';
import { spriteRomOf } from '@rotp/packs';
import { useActivateRomSprites } from '@app/hooks/useActivateRomSprites';
import * as romsStore from '@app/storage/roms-store';
import { useReloadTarget } from './useReloadTarget';
import type { ProfileManagementParams } from './useProfileManagement.type';
import { useLoadProfileForGame } from './useLoadProfileForGame';
import { useOpenProfile } from './useOpenProfile';
import { useRomActions }from './useRomActions';
import { useDeleteProfile } from './useDeleteProfile';

const useProfileManagement = (params: ProfileManagementParams) => {
  const { showDialog, dismissDialog, onProfileLoaded, onGameClear, onGameStop, isGameRunning } = params;
  const { profiles, active: activeProfile, select, refresh, removeConfirmed } = useProfiles();

  const [romStatuses, setRomStatuses] = useState<RomInfo[]>([]);
  const [loadingProfile, setLoadingProfile] = useState<string | null>(null);

  useActivateRomSprites(spriteRomOf(activeProfile?.romFile, romStatuses));

  const refreshProfilesAndRoms = useCallback(async () => {
    const [profileList, romStatusList] = await Promise.all([refresh(), romsStore.listRomsWithStatus()]);
    setRomStatuses(romStatusList);
    return { profiles: profileList, romStatuses: romStatusList };
  }, [refresh]);

  useEffect(() => { void refreshProfilesAndRoms(); }, [refreshProfilesAndRoms, activeProfile?.id]);

  const setActiveProfile = useCallback((profile: Profile | null) => {
    if (profile) void select(profile);
    else useProfilesStore.getState().setActive(null);
  }, [select]);

  const loadProfileForGame = useLoadProfileForGame({ onGameClear, onProfileLoaded, setActiveProfile, setLoadingProfile });

  useReloadTarget(activeProfile, loadProfileForGame);

  const handleSelectProfile = useOpenProfile({
    activeProfile, isGameRunning, isLoading: loadingProfile !== null, stopGame: onGameStop, select,
  });

  const handleCreateProfile = useCallback(async (opts: CreateProfileOptions): Promise<CreateProfileResult> => {
    const result = await runCreateProfileFlow(opts);
    if (!result.success) return result;
    await refreshProfilesAndRoms();
    if (opts.signal?.aborted) return discardProfile(result.profile);
    if (opts.randomizer?.mode === 'archipelia') return result;
    return { ...result, opened: await handleSelectProfile(result.profile) };
  }, [refreshProfilesAndRoms, handleSelectProfile]);

  const handleDeleteProfile = useDeleteProfile({
    profiles, refreshProfilesAndRoms, showDialog, dismissDialog, stopGame: onGameStop, removeConfirmed,
  });

  const { extractionStates, importingRom, handleImportRom, handleExtractAssets, handleDeleteRom } = useRomActions({
    activeProfile, setActiveProfile, refreshProfilesAndRoms, showDialog, dismissDialog, onGameClear,
  });

  const romDisplayInfos = romStatuses.map((rom) => ({
    ...rom,
    extractionStatus: extractionStates[rom.romFile] ?? (rom.hasAssets ? 'ready' : 'idle'),
  }));

  return {
    profiles,
    romStatuses,
    extractionStates,
    romDisplayInfos,
    activeProfile,
    setActiveProfile,
    importingRom,
    loadingProfile,
    loadProfileForGame,
    refreshProfilesAndRoms,
    handleSelectProfile,
    handleCreateProfile,
    handleDeleteProfile,
    handleImportRom,
    handleExtractAssets,
    handleDeleteRom,
  };
};

export { useProfileManagement };
