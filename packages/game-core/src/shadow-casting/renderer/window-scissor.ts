/* @layer bridge-wasm @kind logic */
import type { WindowPatch } from '../windows';
import type { LightFrame, LitPlace } from './renderer.type';

const windowScissor = ({ x, y, width, height }: WindowPatch, { left, top }: LitPlace, { view }: LightFrame, target: { width: number; height: number }): readonly [number, number, number, number] | null => {
  const across = target.width / view.width, down = target.height / view.height;
  const from = Math.max(0, Math.floor((x - left) * across)), to = Math.min(target.width, Math.ceil((x + width - left) * across));
  const above = Math.max(0, Math.floor((y - top) * down)), below = Math.min(target.height, Math.ceil((y + height - top) * down));
  return to > from && below > above ? [from, target.height - below, to - from, below - above] : null;
};

export { windowScissor };
