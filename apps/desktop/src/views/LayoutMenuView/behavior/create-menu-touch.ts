/* @layer renderer-hud @kind logic */
import type { MouseEvent, PointerEvent } from 'react';
import { dropSteps } from './drop-steps';
import { isHolding } from './is-holding';
import { DRAG_START_PX, DROP, GRAB, TAP, TAP_HOLDING } from './menu-touch.constants';
import type { Finger, MenuTouchSource, Spot, TouchHandlers } from './menu-touch.type';
import { tapSteps } from './tap-steps';
import { targetUnder } from './target-under';

const spotOf = ({ clientX, clientY }: PointerEvent): Spot => ({ x: clientX, y: clientY });

const createMenuTouch = ({ inputNow, setDrag }: MenuTouchSource): TouchHandlers => {
  let finger: Finger | null = null;

  const heldBy = (event: PointerEvent): Finger | null => (finger?.id === event.pointerId ? finger : null);

  const letGo = (): void => {
    finger = null;
    setDrag(null);
  };

  const tapAt = (spot: Spot): void => {
    const input = inputNow();
    const target = targetUnder(spot, isHolding(input) ? TAP_HOLDING : TAP, input);
    if (target) tapSteps(target, input.focus).forEach(input.send);
  };

  return {
    onPointerDown: (event) => {
      const input = inputNow();
      if (event.pointerType !== 'touch' || !input.open || finger) return;
      event.preventDefault();
      event.currentTarget.setPointerCapture(event.pointerId);
      const start = spotOf(event);
      const under = targetUnder(start, GRAB, input);
      const from = under?.kind === 'node' && under.at.includes('#') ? under.at : null;
      finger = { id: event.pointerId, start, from, isDragging: false };
    },
    onPointerMove: (event) => {
      const held = heldBy(event);
      if (!held?.from) return;
      const now = spotOf(event);
      const by = { x: now.x - held.start.x, y: now.y - held.start.y };
      held.isDragging ||= Math.hypot(by.x, by.y) >= DRAG_START_PX;
      const { scale } = inputNow();
      if (held.isDragging) setDrag({ from: held.from, by: { x: by.x / scale, y: by.y / scale } });
    },
    onPointerUp: (event) => {
      const held = heldBy(event);
      if (!held) return;
      letGo();
      const input = inputNow();
      if (held.isDragging && held.from) dropSteps(held.from, targetUnder(spotOf(event), DROP, input)).forEach(input.send);
      else tapAt(held.start);
    },
    onPointerCancel: letGo,
    onClickCapture: (event: MouseEvent) => {
      const { nativeEvent } = event;
      if ('pointerType' in nativeEvent && nativeEvent.pointerType === 'touch') event.stopPropagation();
    },
  };
};

export { createMenuTouch };
