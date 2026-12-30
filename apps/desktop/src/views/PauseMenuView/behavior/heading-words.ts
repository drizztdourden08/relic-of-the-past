/* @layer renderer-hud @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { defaultPauseNames } from '@rotp/languages';
import type { PauseLabelKey } from '@rotp/languages';
import type { PauseHeadingWords } from '../../../composites/PauseHeading';
import { HEADING_MESSAGES } from '../../../composites/PauseHeading';
import type { LocalizedNames } from '../PauseMenuView.type';
import { sameWord } from './same-word';

const headingWords = (label: LocalizedNames['label'], t: I18n['t']): PauseHeadingWords => {
  const keys = Object.keys(HEADING_MESSAGES) as PauseLabelKey[];
  return Object.fromEntries(keys.map((key) => {
    const original = defaultPauseNames.labels[key];
    const typed = label(key);
    const word = sameWord(typed, original) ? t(HEADING_MESSAGES[key]) : typed;
    return [key, sameWord(word, original) ? undefined : word];
  }));
};

export { headingWords };
