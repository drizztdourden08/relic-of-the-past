/* @layer bridge-wasm @kind logic */
import type { LightFrame } from '../renderer';
import type { LiveFrame } from './live-scene.type';

const bladeFrame = ({ blade, sword, view }: LiveFrame): LightFrame['blade'] =>
  (blade ? { now: blade, world: [view.left, view.top], isCalm: sword?.wish.isCalm === true } : null);

export { bladeFrame };
