/* @layer bridge-wasm @kind state */
import type { WaterGround } from '../water-ground';
import type { WaterScene } from './live-water.type';

const waterFeed: { scene: WaterScene | null; exit: WaterGround | null } = { scene: null, exit: null };

export { waterFeed };
