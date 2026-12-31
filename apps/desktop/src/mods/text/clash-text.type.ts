/* @layer renderer-app @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';

interface ClashReader {
  other: string;
  wins: boolean;
  text: (text: Text) => string;
}

export type { ClashReader };
