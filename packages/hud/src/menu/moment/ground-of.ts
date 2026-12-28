/* @layer shared-hud @kind logic */
import { chainOf } from '../pages';
import type { MenuGround } from '../moment.type';

const groundOf = ({ menu, state, data, words }: Pick<MenuGround, 'data' | 'menu' | 'state' | 'words'>): MenuGround => {
  const { picked } = state;
  const moving = picked?.moving === true;
  return {
    menu,
    state,
    data,
    words,
    chain: chainOf(menu.pages, state.path),
    numbers: { focused: 0, ...data.numbers, assigning: picked && !moving ? 1 : 0, carrying: moving ? 1 : 0 },
  };
};

export { groundOf };
