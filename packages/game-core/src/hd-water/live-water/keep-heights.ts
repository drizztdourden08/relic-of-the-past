/* @layer bridge-wasm @kind logic */
import type { WaterGround } from '../water-ground';
import type { KnownPlace } from './live-water.type';

const keepHeights = (grounds: WaterGround[], before: KnownPlace | undefined): WaterGround[] =>
  grounds.map((ground, at) => ({ ...ground, heights: ground.heights ?? before?.grounds[at]?.heights ?? null }));

export { keepHeights };
