/* @layer renderer-components @kind logic */
import { sameGamepadInput } from '@drizztdourden08/brock-input';
import type { InputBinding } from '@drizztdourden08/brock-input';

const isChord = (binding: InputBinding): boolean =>
  binding.type === 'keyboard' && Boolean(binding.modifiers?.shift || binding.modifiers?.ctrl || binding.modifiers?.alt);

const sameInput = (a: InputBinding, b: InputBinding): boolean => {
  if (a.type === 'keyboard' && b.type === 'keyboard') return a.code === b.code && !isChord(a) && !isChord(b);
  return sameGamepadInput(a, b);
};

export { sameInput };
