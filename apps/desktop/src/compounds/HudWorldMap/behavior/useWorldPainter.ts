/* @layer renderer-hud @kind hook */
import { useEffect, useRef } from 'react';
import { createWorldMapPainter } from '@rotp/game-core';
import type { WorldMapSight } from '@rotp/game-core';
import { createNameLayer } from './create-name-layer';
import { createWorldWater } from './create-world-water';
import { easedWorldSight } from './eased-world-sight';
import { paintStillWorld } from './paint-still-world';
import { paintWorldSigns } from './paint-world-signs';
import { REDUCED_MOTION } from '../HudWorldMap.constants';
import type { HudWorldMapProps } from '../HudWorldMap.type';
import type { WorldSurfaces } from './world-painter.type';

const useWorldPainter = ({ land, signs, hover }: WorldSurfaces, props: HudWorldMapProps): void => {
  const latest = useRef(props);
  useEffect(() => { latest.current = props; });
  const { pictures, quality } = props.view;

  useEffect(() => {
    const [canvas, over] = [land.current, signs.current?.getContext('2d')];
    if (!canvas || !over) return undefined;
    const painter = createWorldMapPainter(canvas, { pictures, quality });
    const reduced = window.matchMedia(REDUCED_MOTION);
    const water = createWorldWater(() => latest.current.view);
    painter?.setEffect(water.effect);
    const paintNames = createNameLayer();
    const plain = painter ? null : canvas.getContext('2d');
    const run: { id: number; at: number; start: number; sight: WorldMapSight | null } = { id: 0, at: 0, start: performance.now(), sight: null };
    const tick = (now: number): void => {
      run.id = requestAnimationFrame(tick);
      if (document.hidden) return;
      const { view } = latest.current;
      run.sight = easedWorldSight(run.sight, view.sight(), now - run.at);
      run.at = now;
      const time = Math.max(0, now - run.start) / 1000;
      painter?.paint({ sight: run.sight, side: view.side, time: reduced.matches ? 0 : time, hidden: view.hidden });
      if (plain) paintStillWorld(plain, water.plainPicture(view.pictures[view.side], time), run.sight);
      paintWorldSigns(over, latest.current, { sight: run.sight, now, hover: hover.current, paintNames });
    };
    tick(performance.now());
    return () => {
      cancelAnimationFrame(run.id);
      water.effect.dispose();
      painter?.dispose();
    };
  }, [hover, land, pictures, quality, signs]);
};

export { useWorldPainter };
