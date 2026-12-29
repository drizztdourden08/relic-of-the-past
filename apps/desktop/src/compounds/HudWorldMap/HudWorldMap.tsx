/* @layer renderer-hud @kind component */
import { useRef } from 'react';
import { useWorldGestures } from './behavior/useWorldGestures';
import { useWorldPainter } from './behavior/useWorldPainter';
import type { HudWorldMapProps } from './HudWorldMap.type';

const HudWorldMap = (props: HudWorldMapProps) => {
  const { width, height } = props;
  const land = useRef<HTMLCanvasElement>(null);
  const signs = useRef<HTMLCanvasElement>(null);
  useWorldPainter({ land, signs }, props);
  useWorldGestures(signs, props.view);
  const size = { width: Math.max(1, Math.round(width * window.devicePixelRatio)), height: Math.max(1, Math.round(height * window.devicePixelRatio)) };

  return (
    <>
      <canvas ref={land} {...size} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
      <canvas
        ref={signs} {...size}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', touchAction: 'none', pointerEvents: 'auto' }}
      />
    </>
  );
};

export { HudWorldMap };
