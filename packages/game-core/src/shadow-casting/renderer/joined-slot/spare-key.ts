/* @layer bridge-wasm @kind logic */
import type { LayerToMove } from './joined-slot.type';

const spareKey = ({ layer: { width, height }, sort }: LayerToMove): string => `${sort} ${String(width)}x${String(height)}`;

export { spareKey };
