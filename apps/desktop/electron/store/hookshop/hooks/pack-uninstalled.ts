/* @layer electron-main @kind logic */
import type { InstalledRecord } from '@drizztdourden08/brock-catalog/main';
import { markPackText } from '../../../assets/text-changes';
import { logToRenderer } from '../../../lib/renderer-log';

const packUninstalled = async (record: InstalledRecord): Promise<void> => {
  await markPackText(record.kind, record.installedName);
  logToRenderer('app', 'info', `[Hookshop] Uninstalled ${record.itemId}`);
};

export { packUninstalled };
