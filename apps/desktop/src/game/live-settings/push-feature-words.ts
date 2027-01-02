/* @layer bridge-wasm @kind logic */
import type { GameSettings } from '@rotp/features';
import { buildFeatureFlags, buildFeatureWord3, buildFeatureWord4, buildFeatureWord6, buildFeatureWords, buildFluidWorld, buildOriginalQuirks, callIfExported, FEATURES3_GATE_WORD, FEATURES6_GATE_WORD } from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';
import { ENVIRONMENT_SPRITES } from '../environment-sprites/environment-sprites.constants';
import { openFluidPlaces } from '../fluid';
import { setChosenGroveGames } from '../grove-games';
import { setGameplayGateBits } from '../item-power';
import { setSettingsStoryGates } from '../story-gates';

const pushFeatureWords = (mod: EmscriptenModule, settings: GameSettings): number => {
  const features = buildFeatureFlags(settings);
  mod.ccall('WasmSetFeatures', null, ['number'], [features]);
  const { features1, features2 } = buildFeatureWords(settings);
  callIfExported(() => mod.ccall('WasmSetFeatures1', null, ['number'], [features1]));
  callIfExported(() => mod.ccall('WasmSetFeatures2', null, ['number'], [features2]));
  callIfExported(() => mod.ccall('WasmSetGateWord', null, ['number', 'number'], [FEATURES3_GATE_WORD, buildFeatureWord3(settings)]));
  callIfExported(() => mod.ccall('WasmSetFloorSwitchFeedback', null, ['number'], [Number(settings.quickFloorSwitches && !settings.vanillaSafe)]));
  callIfExported(() => mod.ccall('WasmSetSmoothShutters', null, ['number'], [Number(settings.smoothShutters && !settings.vanillaSafe)]));
  callIfExported(() => mod.ccall('WasmSetEnemyBurn', null, ['number'], [Number(settings.enemyBurn && !settings.vanillaSafe)]));
  callIfExported(() => mod.ccall('WasmSetOriginalQuirks', null, ['number'], [buildOriginalQuirks(settings)]));
  const spriteParts = ENVIRONMENT_SPRITES.reduce((mask, part) =>
    (settings.environmentSpriteToggles?.[part.id] ?? part.enabled) ? mask | part.bit : mask, 0);
  callIfExported(() => mod.ccall('WasmSetEnvironmentSpriteParts', null, ['number'], [spriteParts]));
  const fluidParts = buildFluidWorld(settings);
  callIfExported(() => mod.ccall('WasmFluidSet', null, ['number'], [fluidParts]));
  void openFluidPlaces(mod, fluidParts);
  setGameplayGateBits(buildFeatureWord4(settings));
  callIfExported(() => mod.ccall('WasmSetGateWord', null, ['number', 'number'], [FEATURES6_GATE_WORD, buildFeatureWord6(settings)]));
  setSettingsStoryGates(settings.vanillaSafe);
  setChosenGroveGames(settings.groveGames);
  return features;
};

export { pushFeatureWords };
