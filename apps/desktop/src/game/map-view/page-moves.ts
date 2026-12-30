/* @layer renderer-lib @kind logic */
import { useMapPageStore } from '@app/stores/map-page-store';
import type { FloorPlan, PageMoves } from './map-page.type';
import type { CellPoint } from './map-view.type';
import { pageCamera } from './page-camera';

const pageMoves = (plan: Pick<FloorPlan, 'box' | 'rooms'>): PageMoves => {
  const cameraNow = (look = useMapPageStore.getState().look): CellPoint => pageCamera(plan, { ...useMapPageStore.getState(), look });
  const lookFrom = (spot: CellPoint): void => {
    const { x, y } = cameraNow(spot);
    useMapPageStore.getState().lookFrom({ x, y });
  };
  return {
    moveBy: (x, y) => {
      const now = cameraNow();
      lookFrom({ x: now.x + x, y: now.y + y });
    },
    zoomBy: (factor, at) => {
      const now = cameraNow();
      const { zoom: before, zoomTo } = useMapPageStore.getState();
      zoomTo(before * factor);
      const part = before / useMapPageStore.getState().zoom;
      const spot = at ?? now;
      lookFrom({ x: spot.x + (now.x - spot.x) * part, y: spot.y + (now.y - spot.y) * part });
    },
  };
};

export { pageMoves };
