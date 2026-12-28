/* @layer renderer-hud @kind types */
import type { HudHeroFrame, HudHeroSpot } from '../../../behavior/hud-menu-drawing.type';

interface HeroPlace { x: number; y: number; unit: number }

interface HeroStance { frame: HudHeroFrame; spot?: HudHeroSpot | null }

export type { HeroPlace, HeroStance };
