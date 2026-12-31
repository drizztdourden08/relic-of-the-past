/* @layer bridge-wasm @kind logic */
import type { GameSettings } from '@rotp/features';
import { buildPpuFlags, liveSettingsState, pushDisplaySwitches, pushFlyingTiles, pushGbaOptions } from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';
import { pushVolumes } from '@rotp/msu';
import { log } from '../../log-bus';
import { useSpriteAvailabilityStore } from '../../stores/sprite-availability-store';
import { pushDialogLive } from '../live-settings-dialog';
import { pushFeatureWords } from './push-feature-words';

const sendSettingsToCore = (mod: EmscriptenModule, settings: GameSettings): void => {
  liveSettingsState.hudPictures = useSpriteAvailabilityStore.getState().available;
  const features = pushFeatureWords(mod, settings);
  const ppuFlags = buildPpuFlags(settings);
  mod.ccall('WasmSetPpuRenderFlags', null, ['number'], [ppuFlags]);
  pushVolumes(mod, settings);
  pushDisplaySwitches(mod, settings);
  pushFlyingTiles(mod, settings);
  pushGbaOptions(mod, settings);
  pushDialogLive(settings);
  log.app(`Live settings pushed: features 0x${features.toString(16)}, ppu 0x${ppuFlags.toString(16)}`);
};

export { sendSettingsToCore };
