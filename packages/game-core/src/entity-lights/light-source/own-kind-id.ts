/* @layer bridge-wasm @kind logic */
import type { EntityLight } from '../../entity-light-types';

const ownKindId = ({ id, kind, own }: EntityLight): string | null =>
  (kind !== null && (own.color !== null || own.reach !== null) ? `entity-${id}` : kind);

export { ownKindId };
