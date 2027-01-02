/* @layer bridge-wasm @kind barrel */
export { decodeWorldMapFacts } from './decode-world-map-facts';
export { wasmGetWorldMapFacts } from './wasm-get-world-map-facts';
export { wasmHostBirdAsked } from './wasm-host-bird-asked';
export { wasmHostBirdPoint } from './wasm-host-bird-point';
export { wasmHostBirdChoose } from './wasm-host-bird-choose';
export { wasmHostBirdSetWanted } from './wasm-host-bird-set-wanted';
export { wasmMapSetSwordGoal } from './wasm-map-set-sword-goal';
export type { BirdLandings, OutdoorPlace, StoryMark, WorldMapFacts } from './world-map-facts.type';
