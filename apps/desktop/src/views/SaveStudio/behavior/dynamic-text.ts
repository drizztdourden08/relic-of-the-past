/* @layer renderer-components @kind logic */
import type { MessageKey, MessageValues } from '@drizztdourden08/brock-core/i18n';
import { textOf } from '@app/shell/text-bridge';

const dynamicText = (key: string, values?: MessageValues): string => textOf({ key: key as MessageKey, values });

export { dynamicText };
