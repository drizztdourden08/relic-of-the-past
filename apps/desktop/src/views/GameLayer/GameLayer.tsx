/* @layer renderer-components @kind component */
import { useRef, useState } from 'react';
import { useSettings, useT, useText } from '@drizztdourden08/brock-react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { useGameState } from './behavior/useGameState';
import type { EdgeGlowRenderer } from '@rotp/game-core';
import type { AppSettings } from '@app/settings.type';
import { useCanvasFit } from '../../hooks/useCanvasFit';
import { useEdgeEffectRef } from './behavior/useEdgeEffectRef';
import { effectsWanted } from './behavior/effects-wanted';
import { shownCanvases } from './behavior/shown-canvases';
import { useCanvasDisplaySize } from './behavior/useCanvasDisplaySize';
import { useCanvasBufferSize } from './behavior/useCanvasBufferSize';
import { useEdgeGlowLoop } from './behavior/useEdgeGlowLoop';
import { useEffectWarmup } from './behavior/useEffectWarmup';
import { usePerformanceLog } from './behavior/usePerformanceLog';
import { useGameBoot } from './behavior/useGameBoot';
import { useGameViewFocus } from './behavior/useGameViewFocus';
import { usePauseWhenAway } from './behavior/usePauseWhenAway';
import { usePauseWhilePictureLost } from './behavior/usePauseWhilePictureLost';
import { usePictureRecovery } from './behavior/usePictureRecovery';
import { useHandheldWindow } from './behavior/useHandheldWindow';
import { usePublishFitSize } from './behavior/usePublishFitSize';
import { useWindowPlace } from './behavior/useWindowPlace';
import { usePictureAlign } from './behavior/usePictureAlign';
import { usePictureEffects } from './behavior/usePictureEffects';
import { usePictureLayers } from './behavior/usePictureLayers';
import { GameLayerCanvases } from './sub-components/GameLayerCanvases';
import { GameLayerOverlays } from './sub-components/GameLayerOverlays';
import { PictureLostOverlay } from './sub-components/PictureLostOverlay';
import './GameLayer.css';
import type { GameLayerProps } from './GameLayer.type';

const GameLayer = (props: GameLayerProps) => {
  const t = useT();
  const text = useText();
  const { assetData, configIni, profileId, stretch, pixelPerfect = false, edgeEffect = true } = props;
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fxCanvasRef = useRef<HTMLCanvasElement>(null);
  const shadowCanvasRef = useRef<HTMLCanvasElement>(null);
  const groundCanvasRef = useRef<HTMLCanvasElement>(null);
  const holesCanvasRef = useRef<HTMLCanvasElement>(null);
  const seasonCanvasRef = useRef<HTMLCanvasElement>(null);
  const snowCanvasRef = useRef<HTMLCanvasElement>(null);
  const snowfallCanvasRef = useRef<HTMLCanvasElement>(null);
  const waterCanvasRef = useRef<HTMLCanvasElement>(null);
  const weatherCanvasRef = useRef<HTMLCanvasElement>(null);
  const coverCanvasRef = useRef<HTMLCanvasElement>(null);
  const glowRendererRef = useRef<EdgeGlowRenderer | null>(null);
  const edgeEffectRef = useEdgeEffectRef(edgeEffect);
  const { settings } = useSettings<AppSettings>();
  const effects = effectsWanted(settings), { hasLight, hasGround, hasHoles, hasSeasons, hasWater, hasWeather, hasCover } = effects;
  const effectsKey = `${hasLight}-${hasGround}-${hasHoles}-${hasSeasons}-${hasWater}-${hasWeather}-${hasCover}`;
  const { status, error, start } = useGameState();
  usePerformanceLog(status, settings.performanceLogging === true, profileId, canvasRef);
  const [canvasKey, setCanvasKey] = useState(0);
  const { pictureKey, isPictureLost, reloadPicture } = usePictureRecovery({ status, canvasKey, effectsKey, canvasRef, fxCanvasRef, shadowCanvasRef, groundCanvasRef, holesCanvasRef, seasonCanvasRef, snowCanvasRef, waterCanvasRef, weatherCanvasRef, coverCanvasRef });
  const surfaceKey = canvasKey + pictureKey;
  const { bufSize, setBufSize } = useCanvasBufferSize(canvasRef, status, surfaceKey);
  const align = usePictureAlign();

  const { isWindow, shown } = useHandheldWindow(bufSize, status === 'running');
  const fitSize = useCanvasFit({ containerRef, bufW: shown.w, bufH: shown.h, stretch, pixelPerfect });
  const frameSize = useWindowPlace({ containerRef, bufSize, align, fitSize, isWindow });

  useCanvasDisplaySize([canvasRef, fxCanvasRef, shadowCanvasRef, groundCanvasRef, holesCanvasRef, seasonCanvasRef, snowCanvasRef, snowfallCanvasRef, waterCanvasRef, weatherCanvasRef, coverCanvasRef], frameSize, status, `${surfaceKey}-${effectsKey}`);
  usePublishFitSize(fitSize);

  useEdgeGlowLoop({ status, canvasKey: surfaceKey, canvasRef, fxCanvasRef, glowRendererRef, edgeEffectRef, setBufSize });
  usePictureEffects({ ...effects, status, canvasKey: surfaceKey, canvasRef, fxCanvasRef, shadowCanvasRef, groundCanvasRef, holesCanvasRef, seasonCanvasRef, snowCanvasRef, snowfallCanvasRef, waterCanvasRef, weatherCanvasRef, coverCanvasRef });
  useEffectWarmup(effects, status);
  usePictureLayers({ groundCanvasRef, holesCanvasRef, seasonCanvasRef, snowCanvasRef, waterCanvasRef, shadowCanvasRef, snowfallCanvasRef, weatherCanvasRef, coverCanvasRef });
  useGameBoot({ status, canvasKey, canvasRef, assetData, configIni, profileId, start, setCanvasKey });
  usePauseWhenAway(status);
  usePauseWhilePictureLost(isPictureLost);
  useGameViewFocus(containerRef, status);

  return (
    <Box className="game-layer" ref={containerRef} data-align={align} data-window={isWindow || undefined} tabIndex={-1}>
      {status === 'error' && (
        <Box className="game-layer__status-overlay">
          <Text className="game-layer__status-text game-layer__status-text--error">{t('views-game-layer:status.error', { error: text(error ?? '') })}</Text>
        </Box>
      )}
      <GameLayerCanvases
        canvasKey={surfaceKey}
        running={status === 'running'}
        canvasRef={canvasRef}
        fxCanvasRef={fxCanvasRef}
        {...shownCanvases(effects, { shadowCanvasRef, groundCanvasRef, holesCanvasRef, seasonCanvasRef, snowCanvasRef, snowfallCanvasRef, waterCanvasRef, weatherCanvasRef, coverCanvasRef })}
      />
      <GameLayerOverlays status={status} gameCanvasRef={canvasRef} width={fitSize.width} height={fitSize.height} frameSize={frameSize} profileId={profileId} />
      {isPictureLost && <PictureLostOverlay onReload={reloadPicture} />}
    </Box>
  );
};

export { GameLayer };
