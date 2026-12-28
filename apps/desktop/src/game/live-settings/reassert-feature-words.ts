/* @layer bridge-wasm @kind logic */
import { reassertGateWord5 } from '../gate-word-5';
import { setGameplayGateBits } from '../item-power';
import { buildFeatureFlags, buildFeatureWord4, buildFeatureWords, getModule, liveSettingsState, tryVoidCcall } from '@rotp/game-core';

const reassertFeatureWords = (): void => {
  const { settings } = liveSettingsState;
  if (!getModule() || !settings) return;
  const { features1, features2 } = buildFeatureWords(settings);
  tryVoidCcall('WasmSetFeatures', buildFeatureFlags(settings));
  tryVoidCcall('WasmSetFeatures1', features1);
  tryVoidCcall('WasmSetFeatures2', features2);
  setGameplayGateBits(buildFeatureWord4(settings));
  reassertGateWord5();
};

export { reassertFeatureWords };
