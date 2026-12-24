/* @layer renderer-lib @kind logic */
import type { LanguageSet, CreateSetParams } from '@rotp/languages';
import { languages } from '@rotp/languages';
import { changeText, rebuildRoms } from '../assets-store';
import { platformFiles } from '../platform-files';

const createLanguageSet = async (params: CreateSetParams): Promise<LanguageSet> => {
  const created = await changeText(() => languages.createSet(platformFiles(), params));
  await rebuildRoms();
  return created;
};

export { createLanguageSet };
