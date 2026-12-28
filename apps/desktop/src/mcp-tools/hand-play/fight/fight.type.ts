/* @layer renderer-app @kind types */
import type { DevCore, LiveSprite } from '@rotp/game-core';

interface HitCount {
  hits: number | null;
  hurtBy?: string[];
}

interface BossPhase {
  phase: number;
  phases: number;
  hitsLeft?: number;
  note: string;
}

interface BossPart extends HitCount {
  slot: number;
  name: string | null;
  health: number;
  canBeHit: boolean;
}

interface BossFight extends Partial<BossPhase> {
  boss: string;
  parts: BossPart[];
}

type PhaseReader = (core: DevCore, main: LiveSprite, parts: readonly LiveSprite[]) => BossPhase;

export type { BossFight, BossPhase, HitCount, PhaseReader };
