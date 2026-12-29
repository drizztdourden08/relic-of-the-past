/* @layer renderer-hud @kind component */
import type { HudLayerCanvasProps } from './HudLayerCanvas.type';
import './HudLayerCanvas.css';

const HudLayerCanvas = ({ surface, width, height, isHandled = false }: HudLayerCanvasProps) => {
  const [w, h] = [width, height].map((side) => Math.max(1, Math.round(side * window.devicePixelRatio)));

  return <canvas ref={surface} className={`hud-layer-canvas${isHandled ? ' hud-layer-canvas--handled' : ''}`} width={w} height={h} />;
};

export { HudLayerCanvas };
