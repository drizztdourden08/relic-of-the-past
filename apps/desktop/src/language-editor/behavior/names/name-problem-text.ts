/* @layer renderer-components @kind logic */
import { MAX_NAME_LENGTH } from '@rotp/languages';
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { NameProblem } from './name-drafts.type';

const nameProblemText = (t: I18n['t'], { issue, letters, count }: NameProblem): string => {
  if (issue === 'empty') return t('language-names:issue.empty');
  if (issue === 'too-long') return t('language-names:issue.too-long', { max: MAX_NAME_LENGTH, count });
  return t('language-names:issue.missing-glyph', { letters });
};

export { nameProblemText };
