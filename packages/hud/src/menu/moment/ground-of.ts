/* @layer shared-hud @kind logic */
import { chainOf } from '../pages';
import type { MenuGround } from '../moment.type';

const groundOf = ({ menu, state, data, words }: Pick<MenuGround, 'data' | 'menu' | 'state' | 'words'>): MenuGround => ({
  menu,
  state,
  data,
  words,
  chain: chainOf(menu.pages, state.path),
  numbers: { focused: 0, ...data.numbers, assigning: state.picked ? 1 : 0 },
});

export { groundOf };
