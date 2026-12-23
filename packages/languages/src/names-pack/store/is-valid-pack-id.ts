/* @layer shared-storage @kind logic */
import { KEY_RE } from '../names-pack.constants';
import { MAX_PACK_ID } from './names-store.constants';

const isValidPackId = (id: unknown): id is string => typeof id === 'string' && id.length <= MAX_PACK_ID && KEY_RE.test(id);

export { isValidPackId };
