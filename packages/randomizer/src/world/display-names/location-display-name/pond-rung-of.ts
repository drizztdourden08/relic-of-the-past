/* @layer shared-game @kind logic */
import { POND_INSTANCES } from '../../pond/pond-instances';
import { POND_RUNG } from './location-display-name.constants';
import type { PondId } from '../../pond/pond-instance.type';

const pondRungOf = (key: string): { pondId: PondId; rung: string } | undefined => {
  const [, id, rung] = POND_RUNG.exec(key) ?? [];
  const pond = POND_INSTANCES.find((instance) => instance.id === id);
  return pond === undefined || rung === undefined ? undefined : { pondId: pond.id, rung };
};

export { pondRungOf };
