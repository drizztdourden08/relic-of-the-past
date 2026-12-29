/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { BlockTextId } from './block-text.type';

const blockText = (id: BlockTextId): Text => msg(`randomizer-world:block.minigame.${id}`);

export { blockText };
