/* @layer packages @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { modFilesPath } from '../library/mod-files-path';
import { CONTENT_FILE } from './mod-content.constants';
import type { ModContent } from './mod-content.type';

const NO_CONTENT: ModContent = { key: '', packs: [], claims: [] };

const keptContent = async (files: Pick<FileStore, 'readText'>, modId: string): Promise<ModContent> => {
  const text = await files.readText(modFilesPath(modId, CONTENT_FILE)).catch(() => null);
  if (text === null) return NO_CONTENT;
  try {
    return { ...NO_CONTENT, ...JSON.parse(text) as Partial<ModContent> };
  } catch {
    return NO_CONTENT;
  }
};

export { keptContent };
