/* @layer bridge-wasm @kind logic */
import { WORLD_PX } from './flight.constants';
import type { ViewSize, WorldPoint } from './flight.type';

const within = (at: number, half: number): number => Math.min(Math.max(at, half), WORLD_PX - half);

const insideWorld = ({ x, y }: WorldPoint, { width, height }: ViewSize): WorldPoint => ({ x: within(x, width / 2), y: within(y, height / 2) });

export { insideWorld };
