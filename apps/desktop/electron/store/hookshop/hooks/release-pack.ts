/* @layer electron-main @kind logic */
import type { InstalledRecord } from '@drizztdourden08/brock-catalog/main';
import { isStoreKind } from '@rotp/hub-contracts';
import { changePackUsers } from '../../../assets/text-changes';
import { repointProfiles } from '../../repoint-profiles';

const releasePack = async (record: InstalledRecord, replacement: string | null): Promise<number> => {
  const { kind, installedName } = record;
  if (!isStoreKind(kind)) return 0;
  const repoint = () => repointProfiles({ kind, installedName }, replacement);
  const changed = await (kind === 'names' ? changePackUsers(installedName, repoint) : repoint());
  return changed.length;
};

export { releasePack };
