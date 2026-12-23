/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { swatchOf } from '../appearance-summary';
import { useLayoutRefs } from '../layout-refs';
import { colorOf } from './color-of';
import type { Paint } from '@rotp/hud';

const usePaintSwatch = (): (paint: Paint | undefined) => string | undefined => {
  const { palette } = useLayoutRefs();
  return useCallback((paint: Paint | undefined) => {
    if (typeof paint === 'string') return colorOf(paint, palette);
    if (paint === undefined || !('gradient' in paint)) return swatchOf(paint);
    return swatchOf({ ...paint, stops: paint.stops.map((stop) => ({ ...stop, color: colorOf(stop.color, palette) })) });
  }, [palette]);
};

export { usePaintSwatch };
