/* @layer renderer-hud @kind hook */
import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';
import { createWorldMapPainter } from '@rotp/game-core';
import type { WorldMapSight } from '@rotp/game-core';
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
    const plain = painter ? null : canvas.getContext('2d');
    const run: { id: number; at: number; start: number; sight: WorldMapSight | null } = { id: 0, at: 0, start: performance.now(), sight: null };
    const tick = (now: number): void => {
      run.id = requestAnimationFrame(tick);
      if (document.hidden) return;
      const { view, pinSize, width } = latest.current;
      run.sight = easedWorldSight(run.sight, view.sight(), now - run.at);
      run.at = now;
      painter?.paint({ sight: run.sight, side: view.side, time: (now - run.start) / 1000, hidden: view.hidden });
      if (plain) paintStillWorld(plain, view.pictures[view.side], run.sight);
      const size = pinSize * (over.canvas.width / width);
      drawWorldPins(over, view.pins, run.sight, size);
      const board = { width: over.canvas.width, height: over.canvas.height, sight: run.sight, size };
      drawWorldMarks(over, placeMarks(view.marks, board), { size, now, pictureOf: view.pictureOf });
    };
    tick(performance.now());
    return () => {
      cancelAnimationFrame(run.id);
      painter?.dispose();
    };
  }, [land, pictures, quality, signs]);
};

export { useWorldPainter };
