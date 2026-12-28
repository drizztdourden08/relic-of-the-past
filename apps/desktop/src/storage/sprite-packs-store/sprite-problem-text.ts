/* @layer renderer-lib @kind logic */
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { SpritePackError } from '@rotp/packs';
import { SPRITE_PROBLEM_TEXT } from './sprite-problem-text.constants';

const spriteProblemText = ({ problem, detail }: Pick<SpritePackError, 'problem' | 'detail'>): Message =>
  SPRITE_PROBLEM_TEXT[problem](detail);

export { spriteProblemText };
