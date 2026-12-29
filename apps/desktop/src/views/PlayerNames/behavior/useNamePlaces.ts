/* @layer renderer-components @kind hook */
import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';
import { wasmGetViewportInfo } from '@app/game';
import { nameSpots } from '@app/game/together';
import type { PlayerNamesProps } from '../PlayerNames.type';
import { placeName } from './place-name';

const useNamePlaces = ({ width, height }: PlayerNamesProps, count: number): RefObject<HTMLDivElement | null> => {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (count === 0) return;
    let frame = 0;
    const place = (): void => {
      const vp = wasmGetViewportInfo();
      for (const tag of layerRef.current?.querySelectorAll<HTMLElement>('[data-player]') ?? []) {
        const spot = nameSpots.find(tag.dataset.player ?? '');
        const at = vp === null || spot === undefined ? null : placeName(spot, vp, { width, height });
        tag.hidden = at === null;
        if (at !== null) tag.style.translate = `${Math.round(at.x)}px ${Math.round(at.y)}px`;
      }
      frame = requestAnimationFrame(place);
    };
    frame = requestAnimationFrame(place);
    return () => cancelAnimationFrame(frame);
  }, [width, height, count]);

  return layerRef;
};

export { useNamePlaces };
