/* @layer renderer-hud @kind types */
import type { LinePoint } from '../HudDrawnNode.type';

interface HeroPoint extends LinePoint { left: number; right: number; top: number }

interface PieceSpot { spot: HeroPoint | null; isGone: boolean }

export type { HeroPoint, PieceSpot };
