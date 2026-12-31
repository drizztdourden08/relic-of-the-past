/* @layer bridge-wasm @kind logic */
import type { EntityLight } from '../../entity-light-types';
import { ownKindId } from './own-kind-id';

const faintKindId = (light: EntityLight): string | null => {
  const id = light.inTheDark === 'faint' ? ownKindId(light) : null;
  return id === null ? null : `${id}-in-the-dark`;
};

export { faintKindId };
