/* @layer packages @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import type { FoundMod } from '../read/read-mod.type';
import { contentKey } from './content-key';
import { keptContent } from './kept-content';

const changesTexts = async (files: FileStore, mod: FoundMod): Promise<boolean> => {
  const kept = await keptContent(files, mod.id);
  const has = kept.packs.some(({ kind }) => kind === 'language') || mod.manifest.adds.content.some(({ kind }) => kind === 'language');
  return has && kept.key !== await contentKey(files, mod);
};

export { changesTexts };
