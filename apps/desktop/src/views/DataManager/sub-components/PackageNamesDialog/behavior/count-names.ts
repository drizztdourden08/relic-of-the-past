/* @layer renderer-components @kind logic */
import { packFromSet } from '@rotp/languages';
import type { FamilyNames, LanguageSet, PackScope } from '@rotp/languages';
import { PACK_VERSION } from '../PackageNamesDialog.constants';
import { canPackage } from './can-package';

const countNames = (set: LanguageSet, scope: PackScope): number => {
  if (!canPackage(set)) return 0;
  const pack = packFromSet(set, { id: 'count', title: 'count', author: '', version: PACK_VERSION, description: '' }, scope);
  return Object.values<FamilyNames | undefined>(pack.values).reduce((sum, names) => sum + Object.keys(names ?? {}).length, 0);
};

export { countNames };
