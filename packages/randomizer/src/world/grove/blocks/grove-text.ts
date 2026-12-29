/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { GroveTextId } from './grove-text.type';

const groveText = (id: GroveTextId): Text => msg(`randomizer-world:block.grove.${id}`);

export { groveText };
