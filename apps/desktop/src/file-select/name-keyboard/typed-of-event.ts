/* @layer renderer-hud @kind logic */
import { CODE_LETTER, IME_KEYS } from './typed-key.constants';

const typedOfEvent = ({ key, code }: Pick<KeyboardEvent, 'key' | 'code'>): string => {
  if (!IME_KEYS.has(key)) return key;
  return code === 'Minus' ? '-' : CODE_LETTER.exec(code)?.[1]?.toLowerCase() ?? code;
};

export { typedOfEvent };
