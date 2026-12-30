/* @layer bridge-wasm @kind logic */
import type { LightKind } from '../../shadow-casting-types';
import type { MovingLight } from './moving-lights.type';

const outside = (at: number, size: number): number => Math.max(0, -at, at - size);

const lightWeight = ({ x, y, share }: MovingLight, { strength, reach }: LightKind, picture: { width: number; height: number }): number => {
  const away = Math.hypot(outside(x, picture.width), outside(y, picture.height));
  return share * strength * Math.max(0, 1 - away / reach);
};

export { lightWeight };
