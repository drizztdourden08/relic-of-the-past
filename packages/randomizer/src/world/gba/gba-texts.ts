/* @layer shared-game @kind logic */
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { GbaTextKey } from './gba-texts.type';

const gbaText = (key: GbaTextKey): Message => ({ key: `randomizer-world:block.gba.${key}` });

export { gbaText };
