/* @layer renderer-app @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';

const foreignItemText = (owner?: string): Message =>
  (owner === undefined || owner === '' ? msg('randomizer:item.foreign') : msg('randomizer:item.foreign-owned', { owner }));

export { foreignItemText };
