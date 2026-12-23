/* @layer renderer-components @kind logic */
import { sameGamepadInput } from '@drizztdourden08/brock-input';
import type { InputBinding } from '@drizztdourden08/brock-input';

const isChord = (binding: InputBinding): boolean => {
  if (binding.type !== 'keyboard') return false;
  const { shift = false, ctrl = false, alt = false } = binding.modifiers ?? {};
  return shift || ctrl || alt;
};

const sameInput = (a: InputBinding, b: InputBinding): boolean => {
  if (a.type === 'keyboard' && b.type === 'keyboard') return a.code === b.code && !isChord(a) && !isChord(b);
  return sameGamepadInput(a, b);
};

export { sameInput };
