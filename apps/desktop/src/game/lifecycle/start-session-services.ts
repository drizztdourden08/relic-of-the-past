/* @layer bridge-wasm @kind logic */
import { getInputManager } from '@app/input/input-manager/get-input-manager';
import { initHapticBridge } from '@app/input/haptic-bridge/init-haptic-bridge';
import { getPlatform } from '@drizztdourden08/brock-react';
import { useDialogStore } from '../../stores/dialog-store';
import { useGameUIStore } from '../../stores/game-ui-store';
import { followItems } from '../acquired-items';
import { saveOnQuit, startAutoSave } from '../auto-save';
import { deliveryQueue } from '../delivery-queue';
import { initDialogBridge, initTransitionEventsBridge, getProfileId, setInput, lifecycleState } from '@rotp/game-core';
import { hideLobby } from '../hide-lobby';
import { startHostSubscriptions } from '../host-subscriptions';
import { reassertLiveFlagsAfterLoad } from '../live-settings';
import { startRunClock } from '../run';
import { startSession } from '../session-tracker';
import { startSramSync } from '../sram-sync';
import { localTogether } from '../together';
import { togetherLobby } from '../together-lobby';
import { initTrackerBridge } from '../tracker';
import { initUIBridge } from '../ui-bridge';
import { installStreamFeed } from '@app/stream-feed';

const startProfileServices = (): void => {
  const profileId = getProfileId();
  if (!profileId) return;
  startSession(profileId);
  startSramSync();
  startRunClock();
  followItems(profileId);
  const config = lifecycleState.activeAutoSaveConfig;
  if (config?.enabled) startAutoSave(config.intervalSeconds, config.maxEntries);
};

const startSessionServices = (): void => {
  reassertLiveFlagsAfterLoad();
  startHostSubscriptions();
  const inputMgr = getInputManager();
  inputMgr.setWasmBridge(setInput);
  inputMgr.start();
  initTrackerBridge();
  initHapticBridge();
  initTransitionEventsBridge();
  getPlatform().device.keepAwake();
  lifecycleState.appPauseUnsub = getPlatform().device.onAppPause(() => { void saveOnQuit(); });
  initUIBridge(useGameUIStore.getState()._setState);
  initDialogBridge(useDialogStore.getState()._setFrame);
  deliveryQueue.startProcessing();
  installStreamFeed();
  localTogether.start();
  void hideLobby.resume().then(togetherLobby.resume);
  startProfileServices();
};

export { startSessionServices };
