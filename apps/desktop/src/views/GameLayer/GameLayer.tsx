/* @layer renderer-components @kind component */
import { useRef, useState } from 'react';
import { useT, useText } from '@drizztdourden08/brock-react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { useGameState } from './behavior/useGameState';
import type { EdgeGlowRenderer, ShadowRenderer, ShadowCastingProject } from '@rotp/game-core';
import { useCanvasFit } from '../../hooks/useCanvasFit';
import { useShadowEditorStore } from '../../stores/shadow-editor-store';
import { useCanvasDisplaySize } from './behavior/useCanvasDisplaySize';
import { useCanvasBufferSize } from './behavior/useCanvasBufferSize';
import { useEdgeGlowLoop } from './behavior/useEdgeGlowLoop';
import { useGameBoot } from './behavior/useGameBoot';
import { useGameViewFocus } from './behavior/useGameViewFocus';
import { usePauseWhenAway } from './behavior/usePauseWhenAway';
import { usePauseWhilePictureLost } from './behavior/usePauseWhilePictureLost';
import { usePictureRecovery } from './behavior/usePictureRecovery';
import { usePublishFitSize } from './behavior/usePublishFitSize';
import { useShadowCastingLoop } from './behavior/useShadowCastingLoop';
import { usePictureAlign } from './behavior/usePictureAlign';
import { GameLayerCanvases } from './sub-components/GameLayerCanvases';
import { GameLayerOverlays } from './sub-components/GameLayerOverlays';
import { PictureLostOverlay } from './sub-components/PictureLostOverlay';
import './GameLayer.css';
import type { GameLayerProps } from './GameLayer.type';

const GameLayer = (props: GameLayerProps) => {
  const t = useT();
  const text = useText();
  const { assetData, configIni, profileId, stretch, pixelPerfect = false, edgeEffect = true, shadowCasting = false } = props;
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fxCanvasRef = useRef<HTMLCanvasElement>(null);
  const shadowCanvasRef = useRef<HTMLCanvasElement>(null);
  const glowRendererRef = useRef<EdgeGlowRenderer | null>(null);
  const shadowRendererRef = useRef<ShadowRenderer | null>(null);
  const shadowProjectRef = useRef<ShadowCastingProject | null>(null);
  const shadowCastingRef = useRef(shadowCasting);
  shadowCastingRef.current = shadowCasting;
  const edgeEffectRef = useRef(edgeEffect);
  edgeEffectRef.current = edgeEffect;
  const { status, error, start } = useGameState();
  const [canvasKey, setCanvasKey] = useState(0);
  const { pictureKey, isPictureLost, reloadPicture } = usePictureRecovery({ status, canvasKey, canvasRef, fxCanvasRef, shadowCanvasRef });
  const surfaceKey = canvasKey + pictureKey;
  const { bufSize, setBufSize } = useCanvasBufferSize(canvasRef, status, surfaceKey);
  const shadowDebugMode = useShadowEditorStore((s) => s.debugMode);
  const align = usePictureAlign();

  const fitSize = useCanvasFit({ containerRef, bufW: bufSize.w, bufH: bufSize.h, stretch, pixelPerfect });

  useCanvasDisplaySize([canvasRef, fxCanvasRef, shadowCanvasRef], fitSize, status, surfaceKey);
  usePublishFitSize(fitSize);

  useEdgeGlowLoop({ status, canvasKey: surfaceKey, canvasRef, fxCanvasRef, glowRendererRef, edgeEffectRef, setBufSize });
  useShadowCastingLoop({ status, canvasKey: surfaceKey, canvasRef, shadowCanvasRef, shadowRendererRef, shadowProjectRef, shadowCastingRef });
  useGameBoot({ status, canvasKey, canvasRef, assetData, configIni, profileId, start, setCanvasKey });
  usePauseWhenAway(status);
  usePauseWhilePictureLost(isPictureLost);
  useGameViewFocus(containerRef, status);

  return (
    <Box className="game-layer" ref={containerRef} data-align={align} tabIndex={-1}>
      {status === 'error' && (
        <Box className="game-layer__status-overlay">
          <Text className="game-layer__status-text game-layer__status-text--error">{t('views-game-layer:status.error', { error: text(error ?? '') })}</Text>
        </Box>
      )}
      <GameLayerCanvases
        canvasKey={surfaceKey}
        running={status === 'running'}
        shadowDebugMode={shadowDebugMode}
        canvasRef={canvasRef}
        fxCanvasRef={fxCanvasRef}
        shadowCanvasRef={shadowCanvasRef}
      />
      <GameLayerOverlays
        status={status}
        width={fitSize.width}
        height={fitSize.height}
        profileId={profileId}
      />
      {isPictureLost && <PictureLostOverlay onReload={reloadPicture} />}
    </Box>
  );
};

export { GameLayer };
