/* @layer bridge-wasm @kind logic */
import type { BuiltFrom, LightScene } from './height-scene.type';

const sceneMemory = new WeakMap<LightScene, BuiltFrom>();

export { sceneMemory };
