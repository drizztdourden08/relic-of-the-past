/* @layer bridge-wasm @kind logic */
import type { GameSettings } from '@rotp/features';
import { setMasterVolume, callIfExported, toMasterVolume, toWasmVolume } from '@rotp/game-core';
import { msuSyncVolume } from '@drizztdourden08/brock-msu/session';
import type { EmscriptenModule } from '@rotp/game-core';

const pushVolumes = (mod: EmscriptenModule, settings: GameSettings): void => {
  const masterVolume = toMasterVolume(settings);
  setMasterVolume(masterVolume);
  const volumes: readonly (readonly [string, number])[] = [
    ['WasmSetAppMasterVolume', toWasmVolume(masterVolume)],
    ['WasmSetMusicVolume', toWasmVolume(settings.musicVolume, settings.musicMuted)],
    ['WasmSetAmbientVolume', toWasmVolume(settings.ambientVolume, settings.ambientMuted)],
    ['WasmSetSfxVolume', toWasmVolume(settings.sfxVolume, settings.sfxMuted)],
  ];
  for (const [name, volume] of volumes) callIfExported(() => mod.ccall(name, null, ['number'], [volume]));
  msuSyncVolume();
};

export { pushVolumes };
