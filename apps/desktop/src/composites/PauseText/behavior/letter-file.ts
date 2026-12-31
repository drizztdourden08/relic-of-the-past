/* @layer renderer-hud @kind logic */
import { DRAWN_IN_BOTH } from '../PauseText.constants';
import type { LetterArt } from '../PauseText.type';

const letterFile = (stem: string, art: LetterArt): string => (art === 'font' ? stem : stem.replace(DRAWN_IN_BOTH, `${art}-`));

export { letterFile };
