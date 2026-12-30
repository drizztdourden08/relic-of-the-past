/* @layer shared-run @kind constants */
const QUIET_CALLS: readonly string[] = [
  'WasmFreeOriginalFrame', 'WasmRebuildPicture', 'WasmRenderSoundPreview', 'WasmReplayRecord', 'WasmSaveSram', 'WasmSetAmbientVolume', 'WasmSetAppMasterVolume',
  'WasmSetDisplayPerf', 'WasmSetMusicVolume', 'WasmSetPaused', 'WasmSetSfxVolume', 'WasmSetTurboHeld', 'WasmSetTurboSpeed', 'WasmSetVsync',
  'WasmStop',
];

export { QUIET_CALLS };
