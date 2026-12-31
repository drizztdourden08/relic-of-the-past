/* @layer packages @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { modFilesPath } from '../library/mod-files-path';
import { keptContent } from './kept-content';
import { CONTENT_FILE } from './mod-content.constants';
import { DROP_PACK } from './put-pack.constants';

const dropContent = async (files: FileStore, modId: string): Promise<void> => {
  for (const { kind, id } of (await keptContent(files, modId)).packs) await DROP_PACK[kind](files, id).catch(() => undefined);
  await files.remove(modFilesPath(modId, CONTENT_FILE)).catch(() => undefined);
};

export { dropContent };
