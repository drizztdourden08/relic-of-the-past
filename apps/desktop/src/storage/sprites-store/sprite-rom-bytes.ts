/* @layer renderer-lib @kind logic */
import { NO_US_ROM_TEXT, findUsRom, romRelease } from '../asset-files';
import { LocalizedError } from '../localized-error';
import { platformFiles } from '../platform-files';
import { SPRITE_SOURCE_LANGUAGES } from './sprites-store.constants';

const spriteRomBytes = async (picked: Uint8Array): Promise<Uint8Array> => {
  const release = await romRelease(picked);
  if (release === null || SPRITE_SOURCE_LANGUAGES.includes(release.language)) return picked;
  const usRom = await findUsRom(platformFiles());
  if (usRom === null) throw new LocalizedError(NO_US_ROM_TEXT);
  return usRom;
};

export { spriteRomBytes };
