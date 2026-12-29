/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { sizeOfRoute } from '@rotp/stream-views';
import type { RouteDef, RouteSize } from '@rotp/stream-views';
import { useGameFitStore } from '@app/stores/game-fit-store';
import { STREAM_CANVAS } from '../StreamViews.constants';

const fittedPicture = (width: number, height: number): RouteSize | null => {
  if (width <= 0 || height <= 0) return null;
  const scale = Math.min(STREAM_CANVAS.width / width, STREAM_CANVAS.height / height);
  return { width: Math.round(width * scale), height: Math.round(height * scale) };
};

const useRouteSize = (route: RouteDef): RouteSize => {
  const width = useGameFitStore((s) => s.width);
  const height = useGameFitStore((s) => s.height);
  return useMemo(() => sizeOfRoute(route, fittedPicture(width, height)), [route, width, height]);
};

export { useRouteSize };
