/* @layer renderer-app @kind logic */
import { grantMod } from '@rotp/mods';
import { platformFiles } from '@app/storage/platform-files';
import { showSpritePacks } from '../content/show-sprite-packs';
import { readMods } from '../run/read-mods';
import { setModOn } from '../run/set-mod-on';
import type { ModQuestion } from './mod-question.type';
import { putInPlace } from './put-in-place';

const sayYes = async ({ mod, opened }: ModQuestion): Promise<void> => {
  if (opened === null) {
    await grantMod(platformFiles(), mod);
    await readMods();
  } else {
    await putInPlace(opened);
  }
  if (mod.manifest.adds.content.some(({ kind }) => kind === 'sprites')) await showSpritePacks();
  await setModOn(mod.id, true);
};

export { sayYes };
