/* @layer bridge-wasm @kind logic */
import type { Layer } from '../../gl-passes';
import type { JoinedSlot } from './joined-slot.type';

const stampOf = ({ stamps }: JoinedSlot, layer: Layer): number => stamps.get(layer) ?? 0;

const noteChange = (slot: JoinedSlot, layers: readonly (Layer | null)[]): void => {
  for (const layer of layers) if (layer) slot.stamps.set(layer, stampOf(slot, layer) + 1);
};

export { noteChange, stampOf };
