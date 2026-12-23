/* @layer shared-storage @kind logic */
import { isValidPackId } from './is-valid-pack-id';

const assertValidPackId = (id: string): void => {
  if (!isValidPackId(id)) throw new Error(`Invalid names pack id "${id}": use lowercase letters, digits and dashes only.`);
};

export { assertValidPackId };
