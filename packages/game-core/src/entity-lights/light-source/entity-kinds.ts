/* @layer bridge-wasm @kind logic */
import type { LightKind, ShadowCastingProject } from '../../shadow-casting-types';
import { DARK_ROOM_REACH } from '../../shadow-casting/moving-lights/moving-lights.constants';
import { faintKindId } from './faint-kind-id';
import { ownKindId } from './own-kind-id';

const entityKinds = ({ lights, entities }: ShadowCastingProject): LightKind[] => entities.list.flatMap((light) => {
  const base = lights.find(({ id }) => id === light.kind), id = ownKindId(light), faintId = faintKindId(light);
  if (!base || id === null) return [];
  const own = { ...base, id, color: light.own.color ?? base.color, reach: light.own.reach ?? base.reach };
  const faint = faintId === null ? [] : [{ ...own, id: faintId, reach: Math.min(own.reach, DARK_ROOM_REACH) }];
  return id === light.kind ? faint : [own, ...faint];
});

export { entityKinds };
