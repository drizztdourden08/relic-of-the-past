/* @layer renderer-components @kind hook */
import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';
import { viewOrigin } from '@rotp/game-core';
import { wasmGetViewportInfo } from '@app/game';
import { nameSpot } from '@app/game/together';
import { BODY_MIDDLE_PX, HEAD_ABOVE_PX } from '../PlayerNames.constants';
import type { PlayerNamesProps } from '../PlayerNames.type';

/** Moves each name over its player, every frame, without a React render. */
const useNamePlaces = ({ width, height }: PlayerNamesProps, count: number): RefObject<HTMLDivElement | null> => {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (count === 0) return;
    let frame = 0;
    const place = (): void => {
      const vp = wasmGetViewportInfo();
      for (const tag of layerRef.current?.querySelectorAll<HTMLElement>('[data-player]') ?? []) {
        const spot = nameSpot(tag.dataset.player ?? '');
        tag.hidden = vp === null || spot === undefined;
        if (vp === null || spot === undefined) continue;
        const { viewLeft, viewTop } = viewOrigin(vp);
        const x = (spot.x + BODY_MIDDLE_PX - viewLeft) * (width / vp.snesWidth);
        const y = (spot.y - HEAD_ABOVE_PX - viewTop) * (height / vp.snesHeight);
        tag.style.translate = `${Math.round(x)}px ${Math.round(y)}px`;
      }
      frame = requestAnimationFrame(place);
    };
    frame = requestAnimationFrame(place);
    return () => cancelAnimationFrame(frame);
  }, [width, height, count]);

  return layerRef;
};

export { useNamePlaces };
