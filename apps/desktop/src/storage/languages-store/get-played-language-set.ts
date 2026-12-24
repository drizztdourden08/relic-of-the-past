/* @layer renderer-lib @kind logic */
import type { LanguageSet } from '@rotp/languages';
import { withFullRomFont } from '@rotp/languages';
import { platformFiles } from '../platform-files';
import { getLanguageSet } from './get-language-set';

const getPlayedLanguageSet = async (id: string): Promise<LanguageSet | null> => {
  const set = await getLanguageSet(id);
  return set && withFullRomFont(platformFiles(), set);
};

export { getPlayedLanguageSet };
