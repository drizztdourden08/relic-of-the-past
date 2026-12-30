/* @layer renderer-hud @kind hook */
import { useState } from 'react';
import { placedById, resolveValue } from '@rotp/hud';
import type { HudHeroPoseRule, HudLinkSpec } from '@rotp/hud';
import { POSE_ORIGIN } from '../../../../PauseHeroPortrait';
import type { DrawnSurface, LinePoint } from '../HudDrawnNode.type';
import { equippedPicture } from './equipped-picture';
import type { PieceSpot } from './piece-spot.type';
import { useHeroMoment } from './useHeroMoment';

const NO_POSES: readonly HudHeroPoseRule[] = [];

const useSpotNow = ({ hero, piece }: HudLinkSpec, surface: DrawnSurface): LinePoint | null => {
  const { nodes, menu, dataScope } = surface;
  const placed = hero === undefined ? undefined : placedById(nodes, hero);
  const spec = placed?.node.kind === 'element' && placed.node.element.type === 'hero' ? placed.node.element : null;
  const moment = useHeroMoment(spec?.poses ?? NO_POSES, surface);
  if (!placed || !spec || !piece) return null;
  const picture = equippedPicture(menu?.hero, moment);
  const spot = picture?.spots[piece];
  if (!picture || !spot) return null;
  const pixel = resolveValue(spec.zoom, dataScope) * placed.scale;
  return {
    x: placed.rect.x + (POSE_ORIGIN.x - picture.at + spot.x + 0.5) * pixel,
    y: placed.rect.y + (POSE_ORIGIN.y - picture.at + spot.y + 0.5) * pixel,
  };
};

const usePieceSpot = (spec: HudLinkSpec, surface: DrawnSurface): PieceSpot => {
  const now = useSpotNow(spec, surface);
  const [last, setLast] = useState(now);
  if (now && (now.x !== last?.x || now.y !== last.y)) setLast(now);
  return { spot: now ?? last, isGone: !now && surface.menu?.hero?.equipped !== undefined };
};

export { usePieceSpot };
