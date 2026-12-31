/* @layer renderer-hud @kind logic */
import { hasKana } from './has-kana';
import type { KeyAct } from './key-act.type';
import { NEXT_KANA_SHIFT, NEXT_SHIFT } from './name-keyboard.constants';

const shiftKey: KeyAct = (view, keyboard) => {
  const isKana = hasKana(view);
  if (isKana && keyboard.side === 'numbers') return keyboard;
  return { ...keyboard, shift: (isKana ? NEXT_KANA_SHIFT : NEXT_SHIFT)[keyboard.shift] };
};

export { shiftKey };
