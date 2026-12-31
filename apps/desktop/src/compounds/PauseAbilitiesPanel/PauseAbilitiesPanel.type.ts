/* @layer renderer-hud @kind types */
import type { PauseHeadingWords } from '../../composites/PauseHeading';

type PauseAbilityId = 'lift' | 'read' | 'talk' | 'pull' | 'run' | 'swim';

type PauseAbilityWords = Readonly<Record<PauseAbilityId, string>>;

interface PauseAbilitiesPanelProps {
  gloves: number;
  boots: number;
  flippers: number;
  moonPearl: number;
  abilityFlags: number;
  isWide?: boolean;
  headings?: PauseHeadingWords;
  abilityWords?: PauseAbilityWords;
  scale: number;
  spritesBase: string;
  className?: string;
}

interface AbilityCellProps {
  label: string;
  word?: string;
  levelled: boolean;
  owned: boolean;
  liftLevel: number;
  tile: number;
  spritesBase: string;
}

interface AbilityGridProps {
  abilityFlags: number;
  abilityWords?: PauseAbilityWords;
  liftLevel: number;
  inset?: number;
  tile: number;
  spritesBase: string;
}

export type { AbilityCellProps, AbilityGridProps, PauseAbilitiesPanelProps, PauseAbilityId, PauseAbilityWords };
