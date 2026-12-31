/* @layer bridge-wasm @kind logic */
import type { GameSettings } from '@rotp/features';
import { buildPpuFlags, liveSettingsState, pushDisplaySwitches, pushFlyingTiles, pushGbaOptions, setRoughPackSound } from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';
import { pushVolumes } from '@rotp/msu';
import { log } from '../../log-bus';
import { publicAsset } from '../../public-asset/public-asset';
import { useSpriteAvailabilityStore } from '../../stores/sprite-availability-store';
import { pushDialogLive } from '../live-settings-dialog';
import { ROUGH_WORKLET_FILE } from './live-settings.constants';
import { pushFeatureWords } from './push-feature-words';

const tellRoughFailure = (error: unknown): void => {
  log.app(`The rough sound could not be loaded, sound packs keep their own: ${String(error)}`, 'warn');
};

const sendSettingsToCore =(mod: EmscriptenModule, settings: GameSettings): void => {
  liveSettingsState.hudPictures = useSpriteAvailabilityStore.getState().available;
  const features = pushFeatureWords(mod, settings);
  const ppuFlags = buildPpuFlags(settings);
  mod.ccall('WasmSetPpuRenderFlags', null, ['number'], [ppuFlags]);
  pushVolumes(mod, settings);
  pushDisplaySwitches(mod, settings);
  pushFlyingTiles(mod, settings);
  pushGbaOptions(mod, settings);
  void setRoughPackSound(settings.gbaSounds.poorerSound === true && !settings.vanillaSafe, publicAsset(ROUGH_WORKLET_FILE), tellRoughFailure);
  pushDialogLive(settings);
  log.app(`Live settings pushed: features 0x${features.toString(16)}, ppu 0x${ppuFlags.toString(16)}`);
};

export { sendSettingsToCore };
