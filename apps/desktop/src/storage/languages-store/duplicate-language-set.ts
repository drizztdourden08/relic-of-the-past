/* @layer renderer-lib @kind logic */
import type { LanguageSet } from '@rotp/languages';
import { languages } from '@rotp/languages';
import { changeText, rebuildRoms } from '../assets-store';
import { platformFiles } from '../platform-files';

const duplicateLanguageSet = async (sourceId: string, id: string, name: string): Promise<LanguageSet> => {
  const created = await changeText(() => languages.duplicateSet(platformFiles(), sourceId, id, name));
  await rebuildRoms();
  return created;
};

export { duplicateLanguageSet };
