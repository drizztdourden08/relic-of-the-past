/* @layer renderer-hud @kind hook */
import { useState } from 'react';
import type { HudLinkSpec } from '@rotp/hud';
import type { DrawnSurface } from '../HudDrawnNode.type';
import type { PieceSpot } from './piece-spot.type';
import { useSpotNow } from './useSpotNow';

const usePieceSpot = (spec: HudLinkSpec, surface: DrawnSurface): PieceSpot => {
  const now = useSpotNow(spec, surface);
  const [last, setLast] = useState(now);
  if (now && (now.x !== last?.x || now.y !== last.y)) setLast(now);
  return { spot: now ?? last, isGone: !now && surface.menu?.hero?.equipped !== undefined };
};

export { usePieceSpot };
