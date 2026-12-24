/* @layer renderer-components @kind types */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';

type Names<Value extends string> = Readonly<Record<Value, MessageKey>>;

export type { Names };
