/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';

const groveText = (id: string, values?: Record<string, string | number>): Text => msg(`randomizer-world:block.grove.${id}`, values);

export { groveText };
