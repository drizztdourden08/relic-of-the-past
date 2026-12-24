/* @layer renderer-app @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { textOf } from '@app/shell/text-bridge';

const alreadyCoveredMessage = (id: string): string => textOf(msg('views-data-inspector:err.alreadyCovered', { id }));

export { alreadyCoveredMessage };
