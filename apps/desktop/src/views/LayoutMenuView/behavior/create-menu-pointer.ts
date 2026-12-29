/* @layer renderer-hud @kind logic */
import type { MouseEvent, PointerEvent } from 'react';
import { createMouseLead } from './create-mouse-lead';
import { dropSteps } from './drop-steps';
import { DRAG_START_PX, DROP, GRAB } from './menu-pointer.constants';
import type { HeldPointer, MenuPointerInput, MenuPointerSource,PointerHandlers, Spot } from './menu-pointer.type';
import { searchFor } from './search-for';
import { tapSteps } from './tap-steps';
import { targetUnder } from './target-under';
import { touchEvents } from './touch-events';

const spotOf = ({ clientX, clientY }: PointerEvent): Spot => ({ x: clientX, y: clientY });

const hasMoved = ({ movementX, movementY }: PointerEvent): boolean => movementX !== 0 || movementY !== 0;

const isFrom = ({ nativeEvent }: MouseEvent, kind: string): boolean => (
  'pointerType' in nativeEvent && nativeEvent.pointerType === kind
);

const grab = (event: PointerEvent, input: MenuPointerInput): HeldPointer => {
  const isMouse = event.pointerType !== 'touch';
  const start = spotOf(event);
  const under = targetUnder(start, isMouse ? { ...GRAB, reach: 0 } : GRAB, input);
  const from = under?.kind === 'node' && under.at.includes('#') ? under.at : null;
  return { id: event.pointerId, start, from, isMouse, isDragging: false };
};

const createMenuPointer = (source: MenuPointerSource): PointerHandlers => {
  const { inputNow, setDrag } = source;
  const mouse = createMouseLead(source);
  let held: HeldPointer | null = null;

  const letGo = (): void => {
    held = null;
    setDrag(null);
  };

  const tapAt = ({ start, isMouse }: HeldPointer): void => {
    const input = inputNow();
    const target = targetUnder(start, searchFor(input, isMouse), input);
    if (!target) return;
    const focus = isMouse ? mouse.ownFocus() : input.focus;
    if (target.kind === 'node') mouse.choose(target.at);
    tapSteps(target, focus).forEach(input.send);
  };

  const dropAt = (from: string, spot: Spot): void => {
    const input = inputNow();
    mouse.choose(from);
    dropSteps(from, targetUnder(spot, DROP, input)).forEach(input.send);
  };

  const dragTo = (pointer: HeldPointer, now: Spot): void => {
    const { start, from } = pointer;
    if (!from) return;
    const by = { x: now.x - start.x, y: now.y - start.y };
    pointer.isDragging ||= Math.hypot(by.x, by.y) >= DRAG_START_PX;
    const { scale } = inputNow();
    if (pointer.isDragging) setDrag({ from, by: { x: by.x / scale, y: by.y / scale } });
  };

  return {
    onPointerDown: (event) => {
      const input = inputNow();
      if (event.button !== 0 || !input.open || held) return;
      event.preventDefault();
      event.currentTarget.setPointerCapture(event.pointerId);
      held = grab(event, input);
    },
    onPointerMove: (event) => {
      if (held?.id === event.pointerId) dragTo(held, spotOf(event));
      else if (!held && event.pointerType !== 'touch' && hasMoved(event)) mouse.moveTo(spotOf(event));
    },
    onPointerUp: (event) => {
      if (held?.id !== event.pointerId || event.button !== 0) return;
      const pointer = held;
      letGo();
      if (pointer.isDragging && pointer.from) dropAt(pointer.from, spotOf(event));
      else tapAt(pointer);
    },
    onPointerCancel: letGo,
    onPointerLeave: () => source.setReacts(false),
    onContextMenu: (event) => {
      event.preventDefault();
      if (held) letGo();
      else if (isFrom(event, 'mouse') && inputNow().open) inputNow().send(touchEvents.goBack);
    },
    onClickCapture: (event) => { if (isFrom(event, 'touch')) event.stopPropagation(); },
  };
};

export { createMenuPointer };
