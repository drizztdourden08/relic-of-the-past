/* @layer renderer-hud @kind hook */
import { useRef, useState } from 'react';
import { createMenuPointer } from './create-menu-pointer';
import { isHolding } from './is-holding';
import type { MenuDrag, MenuPointer, MenuPointerInput } from './menu-pointer.type';

const useMenuPointer = (input: MenuPointerInput): MenuPointer => {
  const live = useRef(input);
  live.current = input;
  const [drag, setDrag] = useState<MenuDrag | null>(null);
  const [reacts, setReacts] = useState(false);
  const [handlers] = useState(() => createMenuPointer({ inputNow: () => live.current, setDrag, setReacts }));
  const showsButtons = input.open && input.spots.length > 0 && (drag !== null || isHolding(input));

  return { drag, reacts: reacts || drag !== null, showsButtons, handlers };
};

export { useMenuPointer };
