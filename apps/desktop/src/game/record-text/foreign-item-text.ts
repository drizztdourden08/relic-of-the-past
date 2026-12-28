/* @layer renderer-app @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';

const foreignItemText = (owner?: string): Message =>
  (owner === undefined || owner === '' ? msg('randomizer-rotp:item.foreign') : msg('randomizer-rotp:item.foreign-owned', { owner }));

export { foreignItemText };
