/* @layer renderer-hud @kind types */
import type { HudHeroPiece, HudHeroSpec, PlacedNode } from '@rotp/hud';
import type { HeroPicture } from '@app/game/hero-picture';
import type { LinePoint } from '../HudDrawnNode.type';

interface HeroPoint extends LinePoint { left: number; right: number; top: number }

interface PieceSpot { spot: HeroPoint | null; isGone: boolean }

interface HeroPart { placed: PlacedNode; spec: HudHeroSpec }

interface PieceOnHero extends HeroPart { picture: HeroPicture; piece: HudHeroPiece; zoom: number }

export type { HeroPart, HeroPoint, PieceOnHero, PieceSpot };
