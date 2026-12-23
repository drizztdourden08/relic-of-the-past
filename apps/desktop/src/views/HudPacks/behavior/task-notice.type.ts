/* @layer renderer-components @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';

interface TaskNotice {
  tone: 'success' | 'danger';
  text: Text;
}

export type { TaskNotice };
