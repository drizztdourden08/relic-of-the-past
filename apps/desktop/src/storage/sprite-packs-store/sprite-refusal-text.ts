/* @layer renderer-lib @kind logic */
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { SpriteRefusal } from '@rotp/packs';
import { SPRITE_REFUSAL_TEXT } from './sprite-refusal-text.constants';

const spriteRefusalText = ({ reason, detail }: Pick<SpriteRefusal, 'reason' | 'detail'>): Message =>
  SPRITE_REFUSAL_TEXT[reason](detail);

export { spriteRefusalText };
