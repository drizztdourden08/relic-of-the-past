/* @layer renderer-hud @kind component */
import { EvenLetters } from './EvenLetters';
import type { LettersProps } from '../HudText.type';

const Letters = ({ text, even }: LettersProps) => (even ? <EvenLetters text={text} /> : text);

export { Letters };
