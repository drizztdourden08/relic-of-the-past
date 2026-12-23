/* @layer shared-store @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { parseRsp, isRspName, rspProblemOf } from '../../link-sprites/parse-rsp';
import {
  deleteLinkSprite, freeSpriteName, readLinkSprite, safeFileName, writeLinkSprite,
} from '../../link-sprites/link-sprites';
import { PackFileError } from '@rotp/hub-contracts';
import type { InstallProgress, PackInstaller } from '@rotp/hub-contracts';

const install = async (bytes: Uint8Array, files: FileStore, onProgress: (p: InstallProgress) => void) => {
  const sheet = await parseRsp(bytes);
  if (!sheet) throw new PackFileError(await rspProblemOf(bytes), 'This download is not a readable sprite pack.');
  const ownName = safeFileName(`${sheet.meta.name || 'sprite'}.rsp`);
  const name = await freeSpriteName(files, ownName);
  onProgress({ phase: 'unpack', done: 0, total: 1 });
  await writeLinkSprite(files, name, bytes);
  onProgress({ phase: 'unpack', done: 1, total: 1 });
  return { installedName: name, ownName };
};

const uninstall = async (installedName: string, files: FileStore): Promise<void> => {
  if (!isRspName(installedName) || safeFileName(installedName) !== installedName) {
    throw new Error(`Not an installed sprite pack: ${installedName}`);
  }
  await deleteLinkSprite(files, installedName);
};

const settleName = async (installedName: string, ownName: string, files: FileStore): Promise<string> => {
  if (ownName === installedName || await readLinkSprite(files, ownName)) return installedName;
  const bytes = await readLinkSprite(files, installedName);
  if (!bytes) return installedName;
  await writeLinkSprite(files, ownName, bytes);
  await deleteLinkSprite(files, installedName);
  return ownName;
};

const rspInstaller: PackInstaller = { container: 'rsp', install, uninstall, settleName };

export { rspInstaller };
