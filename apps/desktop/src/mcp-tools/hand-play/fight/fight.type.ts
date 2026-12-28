/* @layer renderer-app @kind types */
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

export type { BossFight, BossPart, BossPhase, HitCount };
