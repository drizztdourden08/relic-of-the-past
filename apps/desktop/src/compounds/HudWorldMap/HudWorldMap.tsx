/* @layer renderer-hud @kind component */
import { useRef } from 'react';
import { HudLayerCanvas } from '../../primitives/HudLayerCanvas';
import { useWorldGestures } from './behavior/useWorldGestures';
import { useWorldPainter } from './behavior/useWorldPainter';
import type { HudWorldMapProps, WorldSpotPress } from './HudWorldMap.type';

const HudWorldMap = (props: HudWorldMapProps) => {
  const { width, height } = props;
  const land = useRef<HTMLCanvasElement>(null);
  const signs = useRef<HTMLCanvasElement>(null);
  const hover = useRef<WorldSpotPress | null>(null);
  useWorldPainter({ land, signs, hover }, props);
  useWorldGestures({ signs, hover }, props.view);

  return (
    <>
      <HudLayerCanvas surface={land} width={width} height={height} />
      <HudLayerCanvas surface={signs} width={width} height={height} isHandled />
    </>
  );
};

export { HudWorldMap };
