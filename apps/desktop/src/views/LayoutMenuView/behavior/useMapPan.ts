/* @layer renderer-hud @kind hook */
import { useEffect, useRef } from 'react';
import {
  HOLD_ZOOM, LONGEST_PAN_MS, LOOK, LOOK_PER_SECOND, PAN_PER_SECOND, REPEAT_DELAY_MS, STEER,
} from '../LayoutMenuView.constants';
import type { MapPanInput } from '../LayoutMenuView.type';
import { heldWay } from './held-way';
import { mapGrip } from './map-grip';

const useMapPan = (input: MapPanInput): void => {
  const live = useRef(input);
  const isOn = input.open && mapGrip(input) !== null;

  useEffect(() => { live.current = input; });

  useEffect(() => {
    if (!isOn) return undefined;
    const now = { at: performance.now(), zooming: 0 };
    const step = (at: number): void => {
      const passed = Math.min(LONGEST_PAN_MS, at - now.at);
      now.at = at;
      frame = requestAnimationFrame(step);
      const { relay, zoomWay } = live.current;
      const grip = mapGrip(live.current);
      if (!grip) return;
      const held = relay.heldNow();
      const push = (way: { x: number; y: number }, speed: number, move?: (x: number, y: number) => void): void => {
        const reach = (grip.tall * speed * passed) / 1000;
        if (way.x || way.y) move?.(way.x * reach, way.y * reach);
      };
      push(heldWay(held, STEER), PAN_PER_SECOND, grip.steerBy);
      const tilt = relay.tiltNow();
      push(tilt.x || tilt.y ? tilt : heldWay(held, LOOK), LOOK_PER_SECOND, grip.moveBy);
      const way = zoomWay(held);
      now.zooming = way === 0 ? 0 : now.zooming + passed;
      if (now.zooming > REPEAT_DELAY_MS) grip.zoomBy(Math.exp(way * passed * HOLD_ZOOM));
    };
    let frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [isOn]);
};

export { useMapPan };
