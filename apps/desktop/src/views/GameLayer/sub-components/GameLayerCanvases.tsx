/* @layer renderer-components @kind component */
import { Canvas } from '@drizztdourden08/tessera/primitives';
import { CANVAS_HEIGHT, CANVAS_WIDTH } from '../GameLayer.constants';
import type { GameLayerCanvasesProps } from './GameLayerCanvases.type';

const GameLayerCanvases = (props: GameLayerCanvasesProps) => {
  const { canvasKey, running, canvasRef, fxCanvasRef, shadowCanvasRef, groundCanvasRef, holesCanvasRef, seasonCanvasRef, snowCanvasRef, snowfallCanvasRef, waterCanvasRef, weatherCanvasRef, coverCanvasRef } = props;
  const layers = [{ name: 'ground', ref: groundCanvasRef }, { name: 'holes', ref: holesCanvasRef }, { name: 'season', ref: seasonCanvasRef }, { name: 'snow', ref: snowCanvasRef }, { name: 'water', ref: waterCanvasRef }];
  const overlays = [{ name: 'snowfall', ref: snowfallCanvasRef }, { name: 'weather', ref: weatherCanvasRef }, { name: 'cover', ref: coverCanvasRef }];
  const fxHidden = running ? '' : ' game-layer__fx-canvas--hidden';
  const shadowHidden = running ? '' : ' game-layer__shadow-canvas--hidden';

  return (
    <>
      <Canvas
        key={canvasKey}
        ref={canvasRef}
        id="canvas"
        className={`game-layer__canvas${running ? ' game-layer__canvas--hidden' : ' game-layer__canvas--idle'}`}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
        tabIndex={0}
      />
      <Canvas
        key={`fx-${canvasKey}`}
        ref={fxCanvasRef}
        className={`game-layer__fx-canvas${fxHidden}`}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
      />
      {layers.map(({ name, ref }) => ref && (
        <Canvas
          key={`${name}-${canvasKey}`}
          ref={ref}
          className={`game-layer__picture game-layer__shadow-canvas game-layer__${name}-canvas${shadowHidden}`}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          hidden
        />
      ))}
      {shadowCanvasRef && (
        <Canvas
          key={`shadow-${canvasKey}`}
          ref={shadowCanvasRef}
          className={`game-layer__picture game-layer__shadow-canvas${shadowHidden}`}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
        />
      )}
      {overlays.map(({ name, ref }) => ref && (
        <Canvas
          key={`${name}-${canvasKey}`}
          ref={ref}
          className={`game-layer__picture game-layer__shadow-canvas game-layer__${name}-canvas${shadowHidden}`}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
        />
      ))}
    </>
  );
};

export { GameLayerCanvases };
