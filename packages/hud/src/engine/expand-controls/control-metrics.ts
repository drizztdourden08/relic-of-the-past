/* @layer shared-hud @kind logic */
import { resolveValue } from '../../data/resolve-value';
import { DEFAULT_BOX, DEFAULT_GAP, DEFAULT_ROW_GAP } from './expand-controls.constants';
import type { HudControlsSpec } from '../../types/hud-controls';
import type { Scope } from '../engine.type';
import type { ControlMetrics } from './expand-controls.type';

const controlMetrics = (spec: HudControlsSpec, scope: Scope): ControlMetrics => {
  const box = resolveValue(spec.box ?? DEFAULT_BOX, scope);
  const step = resolveValue(spec.step ?? box, scope);
  return {
    box,
    step,
    rowStep: resolveValue(spec.rowStep ?? step, scope),
    dpadStep: resolveValue(spec.dpadStep ?? step, scope),
    gap: resolveValue(spec.gap ?? DEFAULT_GAP, scope),
    rowGap: resolveValue(spec.rowGap ?? DEFAULT_ROW_GAP, scope),
    perRow: resolveValue(spec.perRow ?? 0, scope),
    room: { w: resolveValue(spec.roomWidth ?? 0, scope), h: resolveValue(spec.roomHeight ?? 0, scope) },
  };
};

export { controlMetrics };
