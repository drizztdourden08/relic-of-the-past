/* @layer renderer-lib @kind logic */
import { GAME_ROM_LANGUAGE } from '@rotp/asset-extraction';
import { languages } from '@rotp/languages';
import { showsPack } from '@app/mods/content/shows-pack';
import { platformFiles } from '../platform-files';
import type { SelectableSet } from './selectable-set.type';

const listSelectableSets = async (): Promise<SelectableSet[]> => {
  const files = platformFiles();
  const [sets, missing] = await Promise.all([languages.list(files), languages.missingRomFonts(files)]);
  return sets.filter(({ id }) => showsPack(id)).map((set) => ({
    ...set,
    lacksBaseFont: set.script !== 'japanese' && set.base !== GAME_ROM_LANGUAGE && missing.includes(set.base),
  }));
};

export { listSelectableSets };
