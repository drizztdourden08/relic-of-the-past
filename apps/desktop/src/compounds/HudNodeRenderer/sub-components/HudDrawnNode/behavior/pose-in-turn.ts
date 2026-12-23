/* @layer renderer-hud @kind logic */
import { resolveValue } from '@rotp/hud';
import type { HudHeroPoseRule } from '@rotp/hud';
import type { StyleScope } from '../../../behavior/hud-node-style.type';

interface PoseTurn { rule: HudHeroPoseRule; sinceMs: number }

const pickTurn = (turns: readonly (PoseTurn & { endMs: number })[], atMs: number): PoseTurn | undefined => {
  const turn = turns.find(({ endMs }) => atMs < endMs) ?? turns[0];
  return turn && { rule: turn.rule, sinceMs: Math.max(0, atMs - turn.sinceMs) };
};

const poseInTurn = (rules: readonly HudHeroPoseRule[], scope: StyleScope, nowMs: number): PoseTurn | undefined => {
  let total = 0;
  const turns = rules.map((rule) => {
    const sinceMs = total;
    total += Math.max(0, resolveValue(rule.time ?? 0, scope));
    return { rule, sinceMs, endMs: total };
  });
  return pickTurn(turns, total > 0 ? nowMs % total : 0);
};

export { poseInTurn };
