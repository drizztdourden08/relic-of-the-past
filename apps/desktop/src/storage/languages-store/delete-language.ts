/* @layer renderer-lib @kind logic */
import { languages } from '@rotp/languages';
import { changeText, rebuildRoms } from '../assets-store';
import { platformFiles } from '../platform-files';
import { releaseLanguage } from './release-language';

const deleteLanguage = async (code: string): Promise<void> => {
  await changeText(() => languages.remove(platformFiles(), code));
  await releaseLanguage(code);
  await rebuildRoms();
};

export { deleteLanguage };
