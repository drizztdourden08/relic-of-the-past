/* @layer bridge-wasm @kind logic */
import { sceneMemory } from '../shadow-casting/height-scene';
import type { LightScene } from '../shadow-casting/height-scene';
import type { KnownLand } from './land-builder.type';

const renewedLand = ({ order, pictures, built }: KnownLand, scene: LightScene, words: Uint16Array): KnownLand => ({
  order: { ...order, tiles: { ...order.tiles, words } },
  pictures,
  built: { ...built, scene, from: sceneMemory.get(scene) ?? built.from },
});

export { renewedLand };
