/* @layer renderer-app @kind component */
import { useRef } from 'react';
import { Box } from '@drizztdourden08/tessera/primitives';
import { BINARY_KIND } from '@rotp/stream-views';
import { useCanvasBufferSize } from '@app/views/GameLayer/behavior/useCanvasBufferSize';
import { useCanvasDisplaySize } from '@app/views/GameLayer/behavior/useCanvasDisplaySize';
import { usePublishFitSize } from '@app/views/GameLayer/behavior/usePublishFitSize';
import { GameLayerCanvases } from '@app/views/GameLayer/sub-components/GameLayerCanvases';
import { useStreamerPanel } from '@app/views/GameView/behavior/useStreamerPanel';
import { HudStreamerPanel } from '@app/views/HudLayoutView';
import { useStreamStore } from '../../store/useStreamStore';
import type { RoutePageProps } from '../../stream.type';
import { useFramePaint } from './behavior/useFramePaint';
import { usePictureEffects } from './behavior/usePictureEffects';
import { usePictureFit } from './behavior/usePictureFit';
import { CANVAS_KEY } from './GameRoute.constants';
import { StreamOverlays } from './sub-components/StreamOverlays';
import { StreamSaves } from './sub-components/StreamSaves';

const GameRoute = ({ route, options }: RoutePageProps) => {
  const picture = useStreamStore((s) => s.slices.picture);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const withHud = route === 'game';
  const running = useFramePaint(canvasRef, withHud ? BINARY_KIND.frame : BINARY_KIND.bare);
  const besideHud = useStreamStore((s) => withHud && (s.slices.overlays?.streamerPanel ?? false));
  const { rootRef, layout, panel, onWidth } = useStreamerPanel(running && besideHud);
  const status = running ? 'running' : 'idle';
  const { bufSize, setBufSize } = useCanvasBufferSize(canvasRef, status, CANVAS_KEY);
  const fitSize = usePictureFit({ containerRef, bufSize, picture, isBeside: panel !== undefined, scale: Number(options.scale ?? 0) });
  const { fxCanvasRef, shadowCanvasRef } = usePictureEffects({ canvasRef, status, picture, setBufSize });

  useCanvasDisplaySize([canvasRef, fxCanvasRef, shadowCanvasRef], fitSize, status, CANVAS_KEY);
  usePublishFitSize(fitSize);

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
