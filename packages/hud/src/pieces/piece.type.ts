/* @layer shared-hud @kind types */
import type { HudIssue } from '../layouts/issue-texts';
import type { HudNode } from '../types/hud-node';

type HudPieceSpot = 'top-left' | 'top' | 'top-right' | 'left' | 'right' | 'bottom-left' | 'bottom' | 'bottom-right';

interface HudPiece {
  id: string;
  at: HudPieceSpot;
  node: HudNode;
}

interface HudPieceNames {
  numbers: readonly string[];
  texts: readonly string[];
}

type HudPieceResult = { ok: true; node: HudNode } | { ok: false; issue: HudIssue | null };

export type { HudPiece, HudPieceNames, HudPieceResult, HudPieceSpot };
