/* @layer bridge-wasm @kind logic */
import type { EntityCast, EntityField } from '../../entity-light-types/entity-light.type';
import { ENTITY_FIELDS } from './entity-fields.constants';

const fieldOf = (memory: Uint8Array, cast: EntityCast, slot: number, field: EntityField): number => {
  const address = ENTITY_FIELDS[cast][field];
  return address === undefined ? 0 : memory[address + slot] ?? 0;
};

export { fieldOf };
