/* @layer bridge-wasm @kind logic */
import type { PartTier } from '../../shadow-casting-types';
import { SLANT } from './height-scene.constants';
import type { TierEdge } from './height-scene.type';

const tierEdge = ({ x, y, width, height, cut }: PartTier, atX: number, atY: number): TierEdge => {
  const across = atX + 0.5 - x - width / 2, down = atY + 0.5 - y - height / 2;
  const right = across < 0 ? -1 : 1, south = down < 0 ? -1 : 1;
  const sideways = Math.abs(across) - width / 2, along = Math.abs(down) - height / 2;
  const slanted = (Math.abs(across) + Math.abs(down) - (width + height) / 2 + cut) * SLANT;
  const far = Math.max(sideways, along, slanted);
  if (far === slanted) return { far, normalX: right * SLANT, normalY: south * SLANT };
  return far === sideways ? { far, normalX: right, normalY: 0 } : { far, normalX: 0, normalY: south };
};

export { tierEdge };
