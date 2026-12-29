/* @layer renderer-components @kind logic */
import type { StagePoint, StageView } from './light-studio.type';

const stageView = {
  fit: (stage: { width: number; height: number }, area: { width: number; height: number }): StageView => {
    const zoom = Math.max(1, Math.min(stage.width / area.width, stage.height / area.height));
    return { zoom, left: (area.width - stage.width / zoom) / 2, top: (area.height - stage.height / zoom) / 2 };
  },
  toArea: ({ left, top, zoom }: StageView, { x, y }: StagePoint): StagePoint => ({ x: left + x / zoom, y: top + y / zoom }),
  toStage: ({ left, top, zoom }: StageView, { x, y }: StagePoint): StagePoint => ({ x: (x - left) * zoom, y: (y - top) * zoom }),
  zoomAt: (view: StageView, at: StagePoint, zoom: number): StageView => {
    const kept = stageView.toArea(view, at);
    return { zoom, left: kept.x - at.x / zoom, top: kept.y - at.y / zoom };
  },
};

export { stageView };
