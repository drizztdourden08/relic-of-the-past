/* @layer renderer-hud @kind hook */
import { useEffect, useRef } from 'react';
import type { PlacedNode } from '@rotp/hud';
import { LONGEST_PAN_MS, PAN_PER_SECOND } from '../LayoutMenuView.constants';
import type { WorldPanInput } from '../LayoutMenuView.type';
import { heldWay } from './held-way';

const showsWorld = ({ node }: PlacedNode): boolean =>
  node.kind === 'element' && node.element.type === 'map' && node.element.view === 'world';

const useWorldPan = ({ open, placed, relay, world }: WorldPanInput): void => {
  const live = useRef(world);
  const isOn = open && world !== null && placed.some(showsWorld);

  useEffect(() => { live.current = world; }, [world]);

  useEffect(() => {
    if (!isOn) return undefined;
    relay.zoomWith((factor) => live.current?.moves?.zoomBy(factor, live.current.sight()));
    return () => relay.zoomWith(null);
  }, [isOn, relay]);

  useEffect(() => {
    if (!isOn) return undefined;
    let last = performance.now();
    const step = (now: number): void => {
      const passed = Math.min(LONGEST_PAN_MS, now - last);
      last = now;
      const way = heldWay(relay.heldNow());
      if (live.current && (way.x || way.y)) {
        const reach = (live.current.sight().tall * PAN_PER_SECOND * passed) / 1000;
        live.current.moves?.moveBy(way.x * reach, way.y * reach);
      }
      frame = requestAnimationFrame(step);
    };
    let frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [isOn, relay]);
};

export { useWorldPan };
