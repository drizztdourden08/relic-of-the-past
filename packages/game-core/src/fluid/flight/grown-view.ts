/* @layer bridge-wasm @kind logic */
import { BASE_VIEW, LARGEST_VIEW } from './create-flight.constants';
import { HIGH_SCALE } from './flight.constants';
import type { ViewSize } from './flight.type';

const beyond = (size: number, base: number): number => Math.max(0, Math.round((size - base) / 2));

const grownView = ({ width, height }: ViewSize): { cols: number; rows: number; high: number } => {
  const high = Math.max(1, Math.min(HIGH_SCALE, LARGEST_VIEW.width / width, LARGEST_VIEW.height / height));
  return { cols: beyond(width * high, BASE_VIEW.width), rows: beyond(height * high, BASE_VIEW.height), high };
};

export { grownView };
