/* @layer bridge-wasm @kind logic */
import type { Layer } from '../../gl-passes';
import type { JoinedSlot } from './joined-slot.type';

const stampOf = ({ stamps }: JoinedSlot, layer: Layer): number => stamps.get(layer) ?? 0;

export { stampOf };
