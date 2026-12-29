/* @layer shared-game @kind logic */
import { ENGLISH_PLACE_NAMES } from './english-place-names.constants';

const englishName = (name: string): string =>
  ENGLISH_PLACE_NAMES.reduce((text, [plain, written]) => text.replace(plain, written), name);

export { englishName };
