/* @layer renderer-hud @kind logic */
import type { MouseEvent, PointerEvent } from 'react';
import { pointerDwell } from './pointer-dwell';
import { createMouseLead } from './create-mouse-lead';
import { dragPointer } from './drag-pointer';
import { dropSteps } from './drop-steps';
import { DROP, GRAB } from './menu-pointer.constants';
import type { HeldPointer, MenuPointerInput, MenuPointerSource, PointerHandlers, Spot } from './menu-pointer.type';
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
  return { id: event.pointerId, start, from, since: performance.now(), over: '', completed: false, isMouse, isDragging: false };
};

const createMenuPointer = (source: MenuPointerSource): { handlers: PointerHandlers; cancel: () => void } => {
  const { inputNow, setDrag } = source;
  const mouse = createMouseLead(source);
  let held: HeldPointer | null = null;

  const letGo = (): void => {
    dwell.clear();
    held = null;
    setDrag(null);
  };

  const tapAt = ({ start, isMouse }: HeldPointer, duration: number): void => {
    const input = inputNow();
    const target = targetUnder(start, searchFor(input, isMouse), input);
    if (!target) return;
    const focus = isMouse ? mouse.ownFocus() : input.focus;
    if (target.kind === 'node') mouse.choose(target.at);
    tapSteps(target, focus).forEach((event) => input.send(event, duration));
  };

  const dropAt = (from: string, spot: Spot, duration: number): void => {
    const input = inputNow();
    mouse.choose(from);
    dropSteps(from, targetUnder(spot, DROP, input)).forEach((event) => input.send(event, duration));
  };

  const finish = (pointer: HeldPointer, spot: Spot, duration: number): void => {
    if (pointer.isDragging && pointer.from) dropAt(pointer.from, spot, duration);
    else tapAt({ ...pointer, start: spot }, duration);
  };
  const dwell = pointerDwell(inputNow, finish);

  const handlers: PointerHandlers = {
    onPointerDown: (event) => {
      const input = inputNow();
      if (event.button !== 0 || !input.open || held) return;
      event.preventDefault();
      event.currentTarget.setPointerCapture(event.pointerId);
      held = grab(event, input);
      dwell.track(held, spotOf(event));
    },
    onPointerMove: (event) => {
      if (held?.id === event.pointerId) { dragPointer(held, spotOf(event), source); dwell.track(held, spotOf(event)); }
      else if (!held && event.pointerType !== 'touch' && hasMoved(event)) mouse.moveTo(spotOf(event));
    },
    onPointerUp: (event) => {
      if (held?.id !== event.pointerId || event.button !== 0) return;
      const pointer = held;
      const spot = spotOf(event);
      dwell.track(pointer, spot);
      letGo();
      if (!pointer.completed) finish(pointer, spot, performance.now() - pointer.since);
    },
    onPointerCancel: letGo,
    onLostPointerCapture: letGo,
    onPointerLeave: () => source.setReacts(false),
    onContextMenu: (event) => {
      event.preventDefault();
      if (held) letGo();
      else if (isFrom(event, 'mouse') && inputNow().open) inputNow().send(touchEvents.goBack);
    },
    onClickCapture: (event) => { if (isFrom(event, 'touch')) event.stopPropagation(); },
  };
  return { handlers, cancel: letGo };
};

export { createMenuPointer };
