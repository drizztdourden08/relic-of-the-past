/* @layer shared-store @kind constants */
import { KIND_CONTAINER } from '../containers';
import type { StoreKind } from '../types';

const STORE_KINDS = Object.keys(KIND_CONTAINER) as readonly StoreKind[];
const FIRST_KINDS: readonly StoreKind[] = ['music', 'character', 'language'];
const KINDS_PARAM = 'kinds';
const KINDS_QUERY: Readonly<Record<string, string>> = { [KINDS_PARAM]: STORE_KINDS.join(',') };

export { STORE_KINDS, FIRST_KINDS, KINDS_PARAM, KINDS_QUERY };
