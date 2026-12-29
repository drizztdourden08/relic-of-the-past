/* @layer renderer-hud @kind hook */
import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';
import { createWorldMapPainter } from '@rotp/game-core';
import type { WorldMapSight } from '@rotp/game-core';
import { createWorldWater } from './create-world-water';
import { drawWorldMarks } from './draw-world-marks';
import { drawWorldPins } from './draw-world-pins';
import { easedWorldSight } from './eased-world-sight';
import { paintStillWorld } from './paint-still-world';
import { placeMarks } from './place-marks';
import type { HudWorldMapProps } from '../HudWorldMap.type';

interface WorldCanvases { land: RefObject<HTMLCanvasElement | null>; signs: RefObject<HTMLCanvasElement | null> }

const useWorldPainter = ({ land, signs }: WorldCanvases, props: HudWorldMapProps): void => {
  const latest = useRef(props);
  useEffect(() => { latest.current = props; });
  const { pictures, quality } = props.view;

  useEffect(() => {
    const [canvas, over] = [land.current, signs.current?.getContext('2d')];
    if (!canvas || !over) return undefined;
    const painter = createWorldMapPainter(canvas, { pictures, quality });
    const water = createWorldWater(() => latest.current.view);
    painter?.setEffect(water.effect);
    const plain = painter ? null : canvas.getContext('2d');
    const run: { id: number; at: number; start: number; sight: WorldMapSight | null } = { id: 0, at: 0, start: performance.now(), sight: null };
    const tick = (now: number): void => {
      run.id = requestAnimationFrame(tick);
      if (document.hidden) return;
      const { view, pinSize, width } = latest.current;
      run.sight = easedWorldSight(run.sight, view.sight(), now - run.at);
      run.at = now;
      const time = Math.max(0, now - run.start) / 1000;
      painter?.paint({ sight: run.sight, side: view.side, time, hidden: view.hidden });
      if (plain) paintStillWorld(plain, water.plainPicture(view.pictures[view.side], time), run.sight);
      const size = pinSize * (over.canvas.width / width);
      drawWorldPins(over, view.pins, run.sight, size);
      const board = { width: over.canvas.width, height: over.canvas.height, sight: run.sight, size };
      drawWorldMarks(over, placeMarks(view.marks, board), { size, now, pictureOf: view.pictureOf });
    };
    tick(performance.now());
    return () => {
      cancelAnimationFrame(run.id);
      water.effect.dispose();
      painter?.dispose();
    };
  }, [land, pictures, quality, signs]);
};

export { useWorldPainter };
