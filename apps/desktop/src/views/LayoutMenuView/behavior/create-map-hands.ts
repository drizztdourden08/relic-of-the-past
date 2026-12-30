/* @layer renderer-hud @kind logic */
import type { MouseEvent } from 'react';
import { createWorldGestures } from '@app/compounds/HudWorldMap';
import type { WorldControls } from '@app/compounds/HudWorldMap';
import type { MapHands, MapHandsInput } from './map-hands.type';
import { mapFrame } from './map-frame';

const createMapHands = (inputNow: () => MapHandsInput): MapHands => {
  const hand = { isMouse: false, hasTapped: false };
  const controlsNow = (): WorldControls => {
    const input = inputNow();
    const frame = mapFrame(input);
    const moves = input.page?.moves;
    return {
      moveBy: (across, down) => { if (frame) moves?.moveBy(across * frame.step, down * frame.step); },
      zoomBy: (factor, across, down) => {
        if (!frame) return;
        const { w, h, step, camera } = frame;
        moves?.zoomBy(factor, { x: camera.x + (across - w / 2) * step, y: camera.y + (down - h / 2) * step });
      },
      press: () => { hand.hasTapped = true; },
    };
  };
  const gestures = createWorldGestures(controlsNow);
  const touching = new Set<number>();

  const spotOf = ({ clientX, clientY }: MouseEvent): { x: number; y: number; isOver: boolean } => {
    const frame = mapFrame(inputNow());
    if (!frame) return { x: 0, y: 0, isOver: false };
    const [x, y] = [clientX - frame.left, clientY - frame.top];
    return { x, y, isOver: x >= 0 && y >= 0 && x <= frame.w && y <= frame.h };
  };

  return {
    isByMouse: () => hand.isMouse,
    noteTap: () => { hand.isMouse = false; },
    handlers: {
      onPointerDown: (event) => {
        hand.isMouse = event.pointerType === 'mouse';
        inputNow().handlers.onPointerDown?.(event);
        const { x, y, isOver } = spotOf(event);
        if (event.button !== 0 || !isOver) return;
        touching.add(event.pointerId);
        gestures.down({ id: event.pointerId, x, y });
      },
      onPointerMove: (event) => {
        if (event.pointerType === 'mouse' && (event.movementX || event.movementY)) hand.isMouse = true;
        inputNow().handlers.onPointerMove?.(event);
        if (touching.has(event.pointerId)) gestures.move({ id: event.pointerId, ...spotOf(event) });
      },
      onPointerUp: (event) => {
        const { handlers } = inputNow();
        hand.hasTapped = !touching.delete(event.pointerId);
        gestures.up(event.pointerId);
        if (hand.hasTapped) handlers.onPointerUp?.(event);
        else handlers.onPointerCancel?.(event);
      },
      onPointerCancel: (event) => {
        touching.delete(event.pointerId);
        gestures.up(event.pointerId);
        inputNow().handlers.onPointerCancel?.(event);
      },
      onPointerLeave: (event) => inputNow().handlers.onPointerLeave?.(event),
      onContextMenu: (event) => inputNow().handlers.onContextMenu?.(event),
      onClickCapture: (event) => inputNow().handlers.onClickCapture?.(event),
      onWheel: (event) => {
        const { x, y, isOver } = spotOf(event);
        if (isOver) gestures.wheel(event.deltaY, x, y);
      },
    },
  };
};

export { createMapHands };
