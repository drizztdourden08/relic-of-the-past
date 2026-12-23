/* @layer electron-main @kind logic */
import type { InstalledRecord } from '@drizztdourden08/brock-catalog/main';
import { markPackText } from '../../../assets/text-changes';
import { logToRenderer } from '../../../lib/renderer-log';

const packInstalled = async (record: InstalledRecord): Promise<void> => {
  const { kind, installedName, meta } = record;
  await markPackText(kind, installedName);
  logToRenderer('app', 'info', `[Hookshop] Installed ${kind ?? 'pack'} "${installedName}" ${String(meta.semver)}`);
};

export { packInstalled };
