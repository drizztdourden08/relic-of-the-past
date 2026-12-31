/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { GbaTextKey } from './gba-texts.type';

const gbaText = (key: GbaTextKey): Text => msg(`randomizer-world:block.gba.${key}`);

export { gbaText };
