/* @layer shared-run @kind constants */
const WHOLLY_FREE = -1;

const LAST_VALUE_NAME = /^Wasm(?:Set(?:Gate|HostGate|Features|OriginalQuirks))/;

const DRAWN_NAMES: ReadonlySet<string> = new Set([
  'WasmHostMenuSetTakeover', 'WasmHostMenuShowPlayer', 'WasmHostMapSetWanted', 'WasmHostBirdSetWanted', 'WasmLightSceneArm',
]);

export { DRAWN_NAMES, LAST_VALUE_NAME, WHOLLY_FREE };
