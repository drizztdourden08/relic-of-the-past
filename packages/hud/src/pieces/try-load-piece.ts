/* @layer shared-hud @kind logic */
import type { Issues } from '../layouts/issue-texts';
import { validateNode } from '../layouts/validate-node';
import { sizeProblemOf } from '../layouts/validate-size';
import type { HudPieceNames, HudPieceResult } from './piece.type';

const tryLoadPiece = (value: unknown, { numbers, texts }: HudPieceNames): HudPieceResult => {
  const tooBig = sizeProblemOf(value);
  if (tooBig) return { ok: false, issue: tooBig };
  const issues: Issues = [];
  const node = validateNode(value, 'piece', { issues, seen: new Set(), context: { extraNames: numbers, texts } });
  return node && issues.length === 0 ? { ok: true, node } : { ok: false, issue: issues[0] ?? null };
};

export { tryLoadPiece };
