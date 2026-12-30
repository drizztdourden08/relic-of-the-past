/* @layer renderer-components @kind component */
import { useRef, useState } from 'react';
import { useSettings, useT, useText } from '@drizztdourden08/brock-react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { useGameState } from './behavior/useGameState';
import type { EdgeGlowRenderer } from '@rotp/game-core';
import type { AppSettings } from '@app/settings.type';
import { useCanvasFit } from '../../hooks/useCanvasFit';
import { effectsWanted } from './behavior/effects-wanted';
import { useCanvasDisplaySize } from './behavior/useCanvasDisplaySize';
import { useCanvasBufferSize } from './behavior/useCanvasBufferSize';
import { useEdgeGlowLoop } from './behavior/useEdgeGlowLoop';
import { useGameBoot } from './behavior/useGameBoot';
import { useGameViewFocus } from './behavior/useGameViewFocus';
import { usePauseWhenAway } from './behavior/usePauseWhenAway';
import { usePauseWhilePictureLost } from './behavior/usePauseWhilePictureLost';
import { usePictureRecovery } from './behavior/usePictureRecovery';
import { usePublishFitSize } from './behavior/usePublishFitSize';
import { useHdGround } from './behavior/useHdGround';
import { useHdWaterFeed } from './behavior/useHdWaterFeed';
import { useHdWaterLoop } from './behavior/useHdWaterLoop';
import { useHdWeatherLoop } from './behavior/useHdWeatherLoop';
import { useShadowCastingLoop } from './behavior/useShadowCastingLoop';
import { usePictureAlign } from './behavior/usePictureAlign';
import { GameLayerCanvases } from './sub-components/GameLayerCanvases';
import { GameLayerOverlays } from './sub-components/GameLayerOverlays';
import { PictureLostOverlay } from './sub-components/PictureLostOverlay';
import './GameLayer.css';
import type { RoomWater } from './behavior/useHdWater.type';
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
  const waterCanvasRef = useRef<HTMLCanvasElement>(null);
  const roomWaterRef = useRef<RoomWater | null>(null);
  const weatherCanvasRef = useRef<HTMLCanvasElement>(null);
  const glowRendererRef = useRef<EdgeGlowRenderer | null>(null);
  const edgeEffectRef = useRef(edgeEffect);
  edgeEffectRef.current = edgeEffect;
  const { hasLight, hasGround, hasWater, hasWeather } = effectsWanted(useSettings<AppSettings>().settings);
  const effectsKey = `${hasLight}-${hasGround}-${hasWater}-${hasWeather}`;
  const { status, error, start } = useGameState();
  const [canvasKey, setCanvasKey] = useState(0);
  const { pictureKey, isPictureLost, reloadPicture } = usePictureRecovery({ status, canvasKey, effectsKey, canvasRef, fxCanvasRef, shadowCanvasRef, groundCanvasRef, waterCanvasRef, weatherCanvasRef });
  const surfaceKey = canvasKey + pictureKey;
  const { bufSize, setBufSize } = useCanvasBufferSize(canvasRef, status, surfaceKey);
  const align = usePictureAlign();

  const fitSize = useCanvasFit({ containerRef, bufW: bufSize.w, bufH: bufSize.h, stretch, pixelPerfect });

  useCanvasDisplaySize([canvasRef, fxCanvasRef, shadowCanvasRef, groundCanvasRef, waterCanvasRef, weatherCanvasRef], fitSize, status, `${surfaceKey}-${effectsKey}`);
  usePublishFitSize(fitSize);

  useEdgeGlowLoop({ status, canvasKey: surfaceKey, canvasRef, fxCanvasRef, glowRendererRef, edgeEffectRef, setBufSize });
  const pictureNow = useHdGround({ status, isWanted: hasGround, canvasKey: surfaceKey, canvasRef, fxCanvasRef, groundCanvasRef });
  useHdWaterFeed({ status, isWanted: hasWater, canvasKey: surfaceKey });
  useShadowCastingLoop({ status, isWanted: hasLight, canvasKey: surfaceKey, canvasRef, pictureNow, shadowCanvasRef, roomWaterRef });
  useHdWaterLoop({ status, isWanted: hasWater, canvasKey: surfaceKey, canvasRef, pictureNow, shadowCanvasRef, waterCanvasRef, roomWaterRef });
  useHdWeatherLoop({ status, isWanted: hasWeather, canvasKey: surfaceKey, canvasRef, pictureNow, waterCanvasRef, weatherCanvasRef });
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
        canvasRef={canvasRef}
        fxCanvasRef={fxCanvasRef}
        shadowCanvasRef={hasLight ? shadowCanvasRef : undefined}
        groundCanvasRef={hasGround ? groundCanvasRef : undefined}
        waterCanvasRef={hasWater ? waterCanvasRef : undefined}
        weatherCanvasRef={hasWeather ? weatherCanvasRef : undefined}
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
