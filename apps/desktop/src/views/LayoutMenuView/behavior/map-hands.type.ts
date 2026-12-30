/* @layer renderer-hud @kind types */
import type { HTMLAttributes } from 'react';
import type { MapPage } from '@app/game/map-view';
import type { MapCamera } from '@app/compounds/HudMap';
import type { MenuPointerInput, PointerHandlers } from './menu-pointer.type';

interface MapHandsInput extends Pick<MenuPointerInput, 'containerRef' | 'placed' | 'scale'> {
  page: MapPage | null;
  handlers: PointerHandlers;
}

interface MapFrame { left: number; top: number; w: number; h: number; step: number; camera: MapCamera }

type MapHandlers = PointerHandlers & Pick<HTMLAttributes<HTMLElement>, 'onWheel'>;

interface MapHands { handlers: MapHandlers; isByMouse: () => boolean; noteTap: () => void }

export type { MapFrame, MapHands, MapHandlers, MapHandsInput };
