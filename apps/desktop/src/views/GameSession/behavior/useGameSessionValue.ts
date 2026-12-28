/* @layer renderer-appshell @kind hook */
import { useCallback, useEffect, useMemo } from 'react';
import { nav, useNavigationStore, widgets } from '@drizztdourden08/brock-react';
import { subscribeGameState } from '@rotp/game-core';
import type { GameSessionValue } from '../GameSession.type';
import { applyLoadedProfile } from './apply-loaded-profile';
import { useAppMainEffects } from './useAppMainEffects';
import { useConfirmDialog } from './useConfirmDialog';
import { useDebugLaunchHooks } from './useDebugLaunchHooks';
import { useDisplaySettings } from './useDisplaySettings';
import { useFailedDocuments } from './useFailedDocuments';
import { useGameLifecycle } from './useGameLifecycle';
import { useLobbyWatchBoot } from './useLobbyWatchBoot';
import { useMsulOpen } from './useMsulOpen';
import { useOpenHubOnStart } from './useOpenHubOnStart';
import { useProfileManagement } from './useProfileManagement';
import { useRandomizerRuntime } from './useRandomizerRuntime';
import { useRunRefusalToast } from './useRunRefusalToast';
import { useSaveOverlay } from './useSaveOverlay';
import { useSaveStateSettings } from './useSaveStateSettings';
import { useActiveNames } from '@app/game/record-text';
import { useSpritePacksInGame } from '@app/game/sprite-packs';
import { useSettingsBridge } from './useSettingsBridge';
import { useShellBridges } from './useShellBridges';
import { useStartupFullscreen } from './useStartupFullscreen';
import { useStartupLaunch } from './useStartupLaunch';
import { useStartupVolume } from './useStartupVolume';
import { useStoreLinks } from './useStoreLinks';

const openNavWidget = (): void => widgets.open('navigation');

const useGameSessionValue = (): GameSessionValue => {
  const dialogs = useConfirmDialog();
  const game = useGameLifecycle();
  const saveState = useSaveStateSettings();
  const display = useDisplaySettings({ isGameRunning: game.isRunning });
  const profileMgmt = useProfileManagement({
    showDialog: dialogs.showDialog,
    dismissDialog: dialogs.dismissDialog,
    onProfileLoaded: (data) => applyLoadedProfile(data, { game, display, saveState }),
    onGameClear: () => game.clearGame(),
    onGameStop: () => game.stop(),
  });
  const saveOverlay = useSaveOverlay(saveState, game.isRunning);
  const screenOpen = useNavigationStore((s) => s.active !== null);
  const profileId = profileMgmt.activeProfile?.id ?? null;

  useActiveNames();
  useSpritePacksInGame(game.isRunning);
  useSettingsBridge({
    isGameRunning: game.isRunning,
    callbacks: {
      onWindowModeChange: display.handleWindowModeChange,
      onConstraintSettingsChange: display.handleConstraintSettingsChange,
      onDisplayPerfChange: display.handleDisplayPerfChange,
      onSaveSlotSettingsChange: saveState.handleSaveSlotSettingsChange,
      onEdgeEffectChange: display.handleEdgeEffectChange,
      onShadowCastingChange: display.handleShadowCastingChange,
      onPixelPerfectChange: display.handlePixelPerfectChange,
    },
  });
  useDebugLaunchHooks({ activeProfile: profileMgmt.activeProfile, loadProfileForGame: profileMgmt.loadProfileForGame, openNavWidget });
  useStartupLaunch({ activeProfile: profileMgmt.activeProfile, loadProfileForGame: profileMgmt.loadProfileForGame });
  useStartupFullscreen();
  useRandomizerRuntime();
  useLobbyWatchBoot(profileMgmt.profiles);
  useMsulOpen();
  useFailedDocuments();
  useRunRefusalToast();
  useStoreLinks();
  useOpenHubOnStart(profileId);
  useShellBridges(game.isRunning);
  useStartupVolume();
  useAppMainEffects({ isGameRunning: game.isRunning, screenOpen, openNavWidget });
  useEffect(() => subscribeGameState((state) => {
    if (state.status === 'error') widgets.open('logs');
  }), []);

  const { activeProfile, loadProfileForGame } = profileMgmt;
  const startGame = useCallback(() => {
    if (!activeProfile) return;
    void loadProfileForGame(activeProfile);
    nav.close();
  }, [activeProfile, loadProfileForGame]);

  const { stop } = game;
  const resetGame = useCallback(() => {
    if (!activeProfile) return;
    void stop().then(() => loadProfileForGame(activeProfile));
  }, [activeProfile, stop, loadProfileForGame]);

  return useMemo(
    () => ({ dialogs, game, display, saveState, saveOverlay, profileMgmt, startGame, resetGame }),
    [dialogs, game, display, saveState, saveOverlay, profileMgmt, startGame, resetGame],
  );
};

export { useGameSessionValue };
