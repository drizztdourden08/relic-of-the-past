/* @layer bridge-wasm @kind logic */
import type { EntityLight } from '../../entity-light-types';
import { fieldOf } from './field-of';

const FACINGS: ReadonlyArray<readonly [x: number, y: number]> = [[1, 0], [-1, 0], [0, 1], [0, -1]];

const signed = (value: number): number => (value > 0x7f ? value - 0x100 : value);

const wayOf = ({ cast, way }: EntityLight, memory: Uint8Array, slot: number): readonly [x: number, y: number] | null => {
  if (way === 'none') return null;
  if (way === 'facing') return FACINGS[fieldOf(memory, cast, slot, 'facing') & 3] ?? null;
  const x = signed(fieldOf(memory, cast, slot, 'speedX')), y = signed(fieldOf(memory, cast, slot, 'speedY'));
  const speed = Math.hypot(x, y);
  return speed === 0 ? null : [x / speed, y / speed];
};

export { wayOf };
