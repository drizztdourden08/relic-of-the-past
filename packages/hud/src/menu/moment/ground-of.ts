/* @layer shared-hud @kind logic */
import { chainOf } from '../pages';
import type { GroundInput, MenuGround } from '../moment.type';

const groundOf = ({ menu, state, data, words, panel: asked }: GroundInput): MenuGround => {
  const { picked } = state;
  const moving = picked?.moving === true;
  const id = asked === undefined ? state.panel : asked;
  const hasFocus = id === null ? state.panel !== null : state.panel === id;
  return {
    menu,
    state,
    data,
    words,
    chain: chainOf(menu.pages, state.path),
    panel: menu.panels?.find((one) => one.id === id) ?? null,
    opened: state.panels.find((one) => one.id === id) ?? null,
    numbers: {
      focused: 0, ...data.numbers, assigning: picked && !moving ? 1 : 0, carrying: moving ? 1 : 0,
      panels_open: state.panels.length, panel_focus: hasFocus ? 1 : 0,
    },
  };
};

export { groundOf };
