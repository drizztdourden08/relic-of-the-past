/* @layer renderer-app @kind component */
import { useRef } from 'react';
import { Box } from '@drizztdourden08/tessera/primitives';
import type { EdgeGlowRenderer, ShadowCastingProject, ShadowRenderer } from '@rotp/game-core';
import { BINARY_KIND } from '@rotp/stream-views';
import { useCanvasBufferSize } from '@app/views/GameLayer/behavior/useCanvasBufferSize';
import { useCanvasDisplaySize } from '@app/views/GameLayer/behavior/useCanvasDisplaySize';
import { usePictureGlowLoop } from '@app/views/GameLayer/behavior/usePictureGlowLoop';
import { usePictureShadowLoop } from '@app/views/GameLayer/behavior/usePictureShadowLoop';
import { usePublishFitSize } from '@app/views/GameLayer/behavior/usePublishFitSize';
import { GameLayerCanvases } from '@app/views/GameLayer/sub-components/GameLayerCanvases';
import '@app/views/GameLayer/GameLayer.css';
import { useStreamerPanel } from '@app/views/GameView/behavior/useStreamerPanel';
import '@app/views/GameView/GameView.css';
import { HudStreamerPanel } from '@app/views/HudLayoutView';
import { useStreamStore } from '../../store/useStreamStore';
import type { RoutePageProps } from '../../stream.type';
import { useFramePaint } from './behavior/useFramePaint';
import { usePictureFit } from './behavior/usePictureFit';
import { CANVAS_KEY, FEED_GLOW_SOURCE, FEED_SHADOW_SOURCE } from './GameRoute.constants';
import { StreamOverlays } from './sub-components/StreamOverlays';
import { StreamSaves } from './sub-components/StreamSaves';

const GameRoute = ({ route, options }: RoutePageProps) => {
  const picture = useStreamStore((s) => s.slices.picture);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fxCanvasRef = useRef<HTMLCanvasElement>(null);
  const shadowCanvasRef = useRef<HTMLCanvasElement>(null);
  const glowRendererRef = useRef<EdgeGlowRenderer | null>(null);
  const shadowRendererRef = useRef<ShadowRenderer | null>(null);
  const shadowProjectRef = useRef<ShadowCastingProject | null>(null);
  const shadowCastingRef = useRef(false);
  shadowCastingRef.current = picture?.shadowCasting ?? false;
  const edgeEffectRef = useRef(false);
  edgeEffectRef.current = picture?.edgeEffect ?? false;
  const withHud = route === 'game';
  const running = useFramePaint(canvasRef, withHud ? BINARY_KIND.frame : BINARY_KIND.bare);
  const besideHud = useStreamStore((s) => s.slices.overlays?.streamerPanel ?? false);
  const { rootRef, layout, panel, onWidth } = useStreamerPanel(running && withHud && besideHud);
  const status = running ? 'running' : 'idle';
  const { bufSize, setBufSize } = useCanvasBufferSize(canvasRef, status, CANVAS_KEY);
  const fitSize = usePictureFit({ containerRef, bufSize, picture, isBeside: panel !== undefined, scale: Number(options.scale ?? 0) });

  useCanvasDisplaySize([canvasRef, fxCanvasRef, shadowCanvasRef], fitSize, status);
  usePublishFitSize(fitSize);
  usePictureGlowLoop({ status, canvasKey: CANVAS_KEY, canvasRef, fxCanvasRef, glowRendererRef, edgeEffectRef, setBufSize }, FEED_GLOW_SOURCE);
  usePictureShadowLoop(
    { status, canvasKey: CANVAS_KEY, canvasRef, shadowCanvasRef, shadowRendererRef, shadowProjectRef, shadowCastingRef },
    FEED_SHADOW_SOURCE,
  );

  return (
    <Box ref={rootRef} className="game-view">
      <Box className="game-layer stream-game" ref={containerRef} data-align={picture?.align} data-filtering={picture?.filtering}>
        <GameLayerCanvases
          canvasKey={CANVAS_KEY}
          running={running}
          shadowDebugMode={false}
          canvasRef={canvasRef}
          fxCanvasRef={fxCanvasRef}
          shadowCanvasRef={shadowCanvasRef}
        />
        {running && <StreamOverlays width={fitSize.width} height={fitSize.height} withHud={withHud} />}
      </Box>
      {panel && <HudStreamerPanel layout={layout} panel={panel} onWidth={onWidth} />}
      <StreamSaves />
    </Box>
  );
};

export { GameRoute };
