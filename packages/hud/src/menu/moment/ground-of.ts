/* @layer shared-hud @kind logic */
import { choiceNumbers } from '../choices';
import { chainOf } from '../pages';
import type { HudMenuState } from '../menu-state.type';
import type { GroundInput, MenuGround } from '../moment.type';
import { pageNumbers } from './page-numbers';

const pickedNumbers = (picked: HudMenuState['picked']): Record<string, number> => {
  const moving = picked?.moving === true;
  return { assigning: picked && !moving ? 1 : 0, carrying: moving ? 1 : 0 };
};

const groundOf = ({ menu, state, data, words, panel: asked }: GroundInput): MenuGround => {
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
      focused: 0, ...choiceNumbers(menu, state), ...data.numbers, ...pageNumbers({ menu, state, data }),
      ...pickedNumbers(state.picked),
      panels_open: state.panels.length, panel_focus: hasFocus ? 1 : 0,
    },
  };
};

export { groundOf };
