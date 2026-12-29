/* @layer renderer-components @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';

interface NoticeReader {
  text: (value: Text) => string;
  streaming: boolean;
}

export type { NoticeReader };
