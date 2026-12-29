/* @layer renderer-hud @kind hook */
import { useCallback, useEffect, useRef } from 'react';
import { drawMap } from './draw-map';
import { easedSight } from './eased-sight';
import { sightOf } from './sight-of';
import type { HudMapProps, MapSight } from '../HudMap.type';

interface Shown { sight: MapSight | null; at: number; key: string }

const useMapPainter = (props: HudMapProps): ((ctx: CanvasRenderingContext2D, now: number) => void) => {
  const latest = useRef(props);
  const shown = useRef<Shown>({ sight: null, at: 0, key: '' });
  useEffect(() => {
    latest.current = props;
    shown.current.key = '';
  });

  return useCallback((ctx, now) => {
    const { view, look, follows, reach, sign, width } = latest.current;
    const { width: w, height: h } = ctx.canvas;
    const pose = view.pose();
    const wish = sightOf({ view, follows, reach, width: w, height: h }, pose);
    if (!wish) {
      ctx.clearRect(0, 0, w, h);
      return;
    }
    const sight = follows ? wish : easedSight(shown.current.sight, wish, now - shown.current.at);
    const key = [sight.x, sight.y, sight.scale, sight.turn, pose?.x, pose?.y, pose?.turn, w, h].join('|');
    const isSame = key === shown.current.key;
    shown.current = { sight, at: now, key };
    if (!isSame) drawMap({ ctx, sight, view, look, sign: sign * (w / width), size: { w, h } }, pose);
  }, []);
};

export { useMapPainter };
