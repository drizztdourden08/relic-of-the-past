/* @layer renderer-hud @kind logic */
import { DRAG_START_PX } from './menu-pointer.constants';
import type { HeldPointer, MenuPointerSource, Spot } from './menu-pointer.type';

const dragPointer = (pointer: HeldPointer, now: Spot, { inputNow, setDrag }: MenuPointerSource): void => {
  const { start, from } = pointer;
  if (!from) return;
  const by = { x: now.x - start.x, y: now.y - start.y };
  pointer.isDragging ||= Math.hypot(by.x, by.y) >= DRAG_START_PX;
  const { scale } = inputNow();
  if (pointer.isDragging) setDrag({ from, by: { x: by.x / scale, y: by.y / scale } });
};

export { dragPointer };
