/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { PauseLabelKey } from '@rotp/languages';
import { HEADING_MESSAGES } from '@app/composites/PauseHeading';
import { drawnWord } from './drawn-word';

const editorHeading = (name: PauseLabelKey, t: I18n['t']): string | undefined => {
  const word = t(HEADING_MESSAGES[name]);
  return word === drawnWord(name) ? undefined : word;
};

export { editorHeading };
