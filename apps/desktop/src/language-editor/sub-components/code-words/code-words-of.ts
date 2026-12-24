/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { CODE_WORDS, ROW_CODES } from './code-words.constants';
import type { CodeWords } from './code-words.type';

const codeWordsOf = (t: I18n['t'], name: string): CodeWords => {
  if (ROW_CODES.has(name)) {
    return {
      label: t('language-editor:code.row', { row: name }),
      description: t('language-editor:code.row.note', { row: name }),
    };
  }
  return CODE_WORDS[name]?.(t) ?? { label: name, description: '' };
};

export { codeWordsOf };
