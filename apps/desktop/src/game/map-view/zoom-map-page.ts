/* @layer renderer-lib @kind logic */
import { useMapPageStore } from '@app/stores/map-page-store';

const zoomMapPage = (factor: number): void => {
  const { zoom, shown: { floors }, zoomTo } = useMapPageStore.getState();
  if (floors.length > 0) zoomTo(zoom * factor);
};

export { zoomMapPage };
