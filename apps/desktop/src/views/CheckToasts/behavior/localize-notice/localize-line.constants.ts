/* @layer renderer-components @kind constants */
import type { MessageValues } from '@drizztdourden08/brock-core/i18n';
import { NAME_MARK, NAMED_TOKENS } from './notice-rule.constants';

const NAMED_VALUES: MessageValues = Object.fromEntries(NAMED_TOKENS.map((token) => [token, `${NAME_MARK}${token}${NAME_MARK}`]));

export { NAMED_VALUES };
