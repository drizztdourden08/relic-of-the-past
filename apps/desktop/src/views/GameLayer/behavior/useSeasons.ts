/* @layer renderer-components @kind hook */
import { useCallback, useRef } from 'react';
import { loadLightProject } from '@app/light-project';
import { createSeasonPicture } from './create-season-picture';
import { hideCanvas } from './hide-canvas';
import { paintSeason } from './paint-season';
import { picturePull } from './picture-pull';
import { useCanvasOverlayLoop } from './useCanvasOverlayLoop';
import type { PictureNow, ShownPicture } from './useHdGround.type';
import type { SeasonPicture, SeasonsParams } from './useSeasons.type';

const useSeasons = ({ status, isWanted, canvasKey, canvasRef, seasonCanvasRef, pictureNow }: SeasonsParams): PictureNow => {
  const seasonRef = useRef<SeasonPicture | null>(null);
  const shownRef = useRef<ShownPicture>({ time: -1, frame: -1, canvas: null });

  const seasonedNow = useCallback<PictureNow>((time) => {
    const season = seasonRef.current, canvas = seasonCanvasRef.current, picture = pictureNow(time);
    if (!season || !canvas || !picture) return picture;
    const { frame } = picturePull;
    if (shownRef.current.time !== time || shownRef.current.frame !== frame) {
      const isDrawn = paintSeason({ ...season, picture, time });
      hideCanvas(canvas, !isDrawn);
      shownRef.current = { time, frame, canvas: isDrawn ? canvas : picture };
    }
    return shownRef.current.canvas;
  }, [pictureNow, seasonCanvasRef]);

  useCanvasOverlayLoop<SeasonPicture>({
    status,
    effect: 'seasons',
    isWanted,
    canvasKey,
    gameCanvasRef: canvasRef,
    fxCanvasRef: seasonCanvasRef,
    rendererRef: seasonRef,
    setup: () => { void loadLightProject(); },
    createRenderer: createSeasonPicture,
    onFrame: ({ time }) => { seasonedNow(time); },
  });

  return seasonedNow;
};

export { useSeasons };
