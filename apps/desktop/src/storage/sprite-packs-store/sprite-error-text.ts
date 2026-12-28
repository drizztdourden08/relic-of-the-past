/* @layer renderer-lib @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { SpritePackError } from '@rotp/packs';
import { errorText } from '../localized-error';
import { spriteProblemText } from './sprite-problem-text';

const spriteErrorText = (err: unknown): Text => (err instanceof SpritePackError ? spriteProblemText(err) : errorText(err));

export { spriteErrorText };
