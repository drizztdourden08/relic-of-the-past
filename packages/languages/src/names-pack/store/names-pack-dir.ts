/* @layer shared-storage @kind logic */
import { assertValidPackId } from './assert-valid-pack-id';
import { NAMES_DIR } from './names-store.constants';

const namesPackDir = (id: string): string => {
  assertValidPackId(id);
  return `${NAMES_DIR}/${id}`;
};

export { namesPackDir };
