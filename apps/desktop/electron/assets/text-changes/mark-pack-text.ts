/* @layer electron-main @kind logic */
import type { InstalledRecord } from '@drizztdourden08/brock-catalog/main';
import type { FileStore } from '@drizztdourden08/brock-core';
import { assets, roms } from '@rotp/roms';
import { romsUsingPack } from '@app/profiles/storage/roms-using-pack';
import { createNodeFileStore } from '../../lib/node-file-store';
import { announceMarks } from './announce-marks';

const romsOf = async (files: FileStore, kind: InstalledRecord['kind'], installedName: string): Promise<string[]> => {
  if (kind === 'language') return roms.listRoms(files);
  return kind === 'names' ? romsUsingPack(files, installedName) : [];
};

const markPackText = async (kind: InstalledRecord['kind'], installedName: string): Promise<void> => {
  const files = createNodeFileStore();
  const romFiles = await romsOf(files, kind, installedName);
  if (romFiles.length === 0) return;
  await assets.markForRebuild(files, romFiles);
  announceMarks();
};

export { markPackText };
