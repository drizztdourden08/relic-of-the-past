/* @layer bridge-wasm @kind logic */
import { getInputManager } from '@app/input/input-manager/get-input-manager';
import { destroyHapticBridge } from '@rotp/input-mapping';
import { getPlatform } from '@drizztdourden08/brock-react';
import { followItems } from '../acquired-items';
import { stopAutoSave } from '../auto-save';
import { resetMasterVolume, resetHostGates, stopDialogBridge, clearGlyphAtlas, destroyTransitionEventsBridge, setModule, setProfileId, setState, lifecycleState } from '@rotp/game-core';
import { deliveryQueue } from '../delivery-queue';
import { hideLobby } from '../hide-lobby';
import { forgetRound } from '../prepared-round/forget-round';
import { endProof } from '../race-proof';
import { raceHold } from '../race/race-hold';
import { countRunReset, stopRunClock } from '../run';
import { endSession } from '../session-tracker';
import { stopSramSync } from '../sram-sync';
import { localTogether } from '../together';
import { togetherLobby } from '../together-lobby';
import { destroyTrackerBridge } from '../tracker';
import { stopUIBridge } from '../ui-bridge';
import { rotpCore } from './rotp-core';
import { saveBeforeQuit } from './save-before-quit';

const stopSessionServices = (): void => {
  hideLobby.stop();
  togetherLobby.stop();
  localTogether.leave();
  stopAutoSave();
  stopSramSync();
  followItems(null);
  stopUIBridge();
  stopDialogBridge();
  clearGlyphAtlas();
  deliveryQueue.stopProcessing();
  deliveryQueue.clear();
  destroyTrackerBridge();
  destroyHapticBridge();
  destroyTransitionEventsBridge();
  lifecycleState.appPauseUnsub?.();
  lifecycleState.appPauseUnsub = null;
  getPlatform().device.allowSleep();
  resetMasterVolume();
  getInputManager().stop();
};

const resetGame = async (): Promise<void> => {
  await endProof();
  await saveBeforeQuit();
  countRunReset();
  await stopRunClock();
  await endSession();
  stopSessionServices();
  rotpCore.stop();
  raceHold.forget();
  setModule(null);
  setProfileId(null);
  Object.assign(window, { __zelda3Module: null });
  resetHostGates();
  forgetRound();
  setState({ status: 'idle', error: null });
};

export { resetGame };
