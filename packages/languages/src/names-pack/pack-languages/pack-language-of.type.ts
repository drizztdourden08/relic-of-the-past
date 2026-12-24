/* @layer shared-storage @kind types */
import type { LanguageSet } from '../../messages';

type SetIdentity = Pick<LanguageSet, 'id' | 'name' | 'base' | 'origin'>;

export type { SetIdentity };
