/* @layer renderer-hud @kind hook */
import { useEffect, useRef } from 'react';
import type { PlacedNode } from '@rotp/hud';
import type { HudWorldView } from '@app/compounds/HudWorldMap';
import { LONGEST_PAN_MS, PAN_PER_SECOND } from '../LayoutMenuView.constants';
import type { WorldPanInput } from '../LayoutMenuView.type';
import { heldWay } from './held-way';

const showsWorld = ({ node }: PlacedNode): boolean =>
  node.kind === 'element' && node.element.type === 'map' && node.element.view === 'world';

const steer = ({ marks, moves, sight }: HudWorldView, way: ReturnType<typeof heldWay>, passed: number): void => {
  if (!way.x && !way.y) return;
  const now = sight();
  const reach = (now.tall * PAN_PER_SECOND * passed) / 1000;
  moves?.steerBy(way.x * reach, way.y * reach, marks.find(({ kind }) => kind === 'hero') ?? now);
};

const useWorldPan = ({ open, placed, relay, world }: WorldPanInput): void => {
  const live = useRef(world);
  const isOn = open && world !== null && placed.some(showsWorld);

  useEffect(() => { live.current = world; }, [world]);

  useEffect(() => {
    if (!isOn) return undefined;
    relay.zoomWith((factor) => {
      const now = live.current;
      now?.moves?.zoomBy(factor, now.cursor ?? now.sight());
    });
    return () => relay.zoomWith(null);
  }, [isOn, relay]);

  useEffect(() => {
    if (!isOn) return undefined;
    let last = performance.now();
    const step = (now: number): void => {
      const passed = Math.min(LONGEST_PAN_MS, now - last);
      last = now;
      if (live.current) steer(live.current, heldWay(relay.heldNow()), passed);
      frame = requestAnimationFrame(step);
    };
    let frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [isOn, relay]);
};

export { useWorldPan };
