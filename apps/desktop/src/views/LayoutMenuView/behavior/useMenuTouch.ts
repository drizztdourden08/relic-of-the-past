/* @layer renderer-hud @kind hook */
import { useRef, useState } from 'react';
import { createMenuTouch } from './create-menu-touch';
import { isHolding } from './is-holding';
import type { MenuDrag, MenuTouch, MenuTouchInput } from './menu-touch.type';

const useMenuTouch = (input: MenuTouchInput): MenuTouch => {
  const live = useRef(input);
  live.current = input;
  const [drag, setDrag] = useState<MenuDrag | null>(null);
  const [handlers] = useState(() => createMenuTouch({ inputNow: () => live.current, setDrag }));
  const showsButtons = input.open && input.spots.length > 0 && (drag !== null || isHolding(input));

  return { drag, showsButtons, handlers };
};

export { useMenuTouch };
