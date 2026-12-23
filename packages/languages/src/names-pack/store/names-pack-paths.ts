/* @layer shared-storage @kind logic */
import { NAMES_FILES } from '@rotp/hub-contracts';
import { KEY_RE } from '../names-pack.constants';
import { MAX_PACK_ID, NAMES_DIR } from './names-store.constants';

const isValidPackId = (id: unknown): id is string => typeof id === 'string' && id.length <= MAX_PACK_ID && KEY_RE.test(id);

const assertValidPackId = (id: string): void => {
  if (!isValidPackId(id)) throw new Error(`Invalid names pack id "${id}": use lowercase letters, digits and dashes only.`);
};

const namesPackDir = (id: string): string => {
  assertValidPackId(id);
  return `${NAMES_DIR}/${id}`;
};

const namesPackFile = (id: string): string => `${namesPackDir(id)}/${NAMES_FILES.names}`;

const namesPackLicense = (id: string): string => `${namesPackDir(id)}/${NAMES_FILES.license}`;

export { assertValidPackId, isValidPackId, namesPackDir, namesPackFile, namesPackLicense };
