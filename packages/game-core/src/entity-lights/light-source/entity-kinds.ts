/* @layer bridge-wasm @kind logic */
import type { LightKind, ShadowCastingProject } from '../../shadow-casting-types';
import { ownKindId } from './own-kind-id';

const entityKinds = ({ lights, entities }: ShadowCastingProject): LightKind[] => entities.list.flatMap((light) => {
  const base = lights.find(({ id }) => id === light.kind), id = ownKindId(light);
  return base && id !== light.kind && id !== null ? [{ ...base, id, color: light.own.color ?? base.color, reach: light.own.reach ?? base.reach }] : [];
});

export { entityKinds };
