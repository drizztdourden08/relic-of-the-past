/* @layer renderer-lib @kind logic */
import type { GameSettings } from '@rotp/features';
import { buildFeatureFlags, buildFeatureWord3, buildFeatureWord4, buildFeatureWord6, buildFeatureWords, buildOriginalQuirks, gbaSlotBytes } from '@rotp/game-core';

const settingWords = (settings: GameSettings): readonly (readonly [slot: string, word: number])[] => {
  const { features1, features2 } = buildFeatureWords(settings);
  return [
    ['WasmSetFeatures', buildFeatureFlags(settings)],
    ['WasmSetFeatures1', features1],
    ['WasmSetFeatures2', features2],
    ['WasmSetGateWord 3', buildFeatureWord3(settings)],
    ['WasmSetGateWord 4', buildFeatureWord4(settings)],
    ['WasmSetGateWord 6', buildFeatureWord6(settings)],
    ['WasmSetOriginalQuirks', buildOriginalQuirks(settings)],
    ...gbaSlotBytes(settings).map(([slot, byte]) => [`WasmSetHandheldOption ${slot}`, byte] as const),
  ];
};

export { settingWords };
