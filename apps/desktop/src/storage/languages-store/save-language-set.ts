/* @layer renderer-lib @kind logic */
import type { LanguageSet } from '@rotp/languages';
import { languages } from '@rotp/languages';
import { romsUsingSet } from '@app/profiles/storage/roms-using-set';
import { changeText, rebuildSoon } from '../assets-store';
import { platformFiles } from '../platform-files';

const saveLanguageSet = async (set: LanguageSet): Promise<void> => {
  await changeText(() => languages.saveSet(platformFiles(), set));
  rebuildSoon(await romsUsingSet(platformFiles(), set.id));
};

export { saveLanguageSet };
