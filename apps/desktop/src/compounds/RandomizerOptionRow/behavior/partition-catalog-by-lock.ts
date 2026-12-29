/* @layer renderer-components @kind logic */
import type { OptionDef, OptionGroup } from '@rotp/randomizer';
import type { CatalogByLock } from '../RandomizerOptionRow.type';
import { isManagedKey } from './is-managed-key';

const partitionCatalogByLock = (
  catalog: readonly OptionDef[],
  groups: readonly OptionGroup[],
): CatalogByLock => {
  const unlocked = catalog.filter((option) => !option.locked && !isManagedKey(option.key));
  const unlockedGroups = groups
    .map((group) => ({ group, options: unlocked.filter((option) => option.group === group.id) }))
    .filter((entry) => entry.options.length > 0);
  return { unlocked, unlockedGroups };
};

export { partitionCatalogByLock };
