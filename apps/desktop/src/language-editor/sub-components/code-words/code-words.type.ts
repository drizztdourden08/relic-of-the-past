/* @layer renderer-components @kind types */
import type { I18n } from '@drizztdourden08/brock-core/i18n';

type CodeWords = { label: string; description: string };

type CodeWordsOf = (t: I18n['t']) => CodeWords;

export type { CodeWords, CodeWordsOf };
