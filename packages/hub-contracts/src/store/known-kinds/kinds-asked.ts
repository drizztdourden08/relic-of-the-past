/* @layer shared-store @kind logic */
import type { StoreKind } from '../types';
import { FIRST_KINDS, STORE_KINDS } from './known-kinds.constants';

const kindsAsked = (list: string | undefined): readonly StoreKind[] => {
  const named = new Set((list ?? '').split(','));
  const known = STORE_KINDS.filter((kind) => named.has(kind));
  return known.length > 0 ? known : FIRST_KINDS;
};

export { kindsAsked };
