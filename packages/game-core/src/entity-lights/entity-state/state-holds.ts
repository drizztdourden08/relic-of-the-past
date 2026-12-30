/* @layer bridge-wasm @kind logic */
import type { EntityLight } from '../../entity-light-types';
import { fieldOf } from './field-of';

const stateHolds = ({ cast, states }: Pick<EntityLight, 'cast' | 'states'>, memory: Uint8Array, slot: number): boolean => states.every(({ field, from, to }) => {
  const value = fieldOf(memory, cast, slot, field);
  return value >= from && value <= to;
});

export { stateHolds };
