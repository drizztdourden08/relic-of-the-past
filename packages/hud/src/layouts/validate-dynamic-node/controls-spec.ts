/* @layer shared-hud @kind logic */
import { HUD_CONTROL_VARIABLES } from '../../data/variables';
import { HUD_CONTROL_GROUPS, choiceValues, fieldNames } from '../../schema';
import { ISSUE } from '../issue-texts';
import { checkKeys, isRecord } from '../validate-box';
import { readFields } from '../validate-fields';
import { CONTROLS_FIELDS } from './validate-dynamic-node.constants';
import type { HudControlsSpec } from '../../types/hud-controls';
import type { HudNode } from '../../types/hud-node';
import type { NodeContext, NodeValidator } from '../validate-container';

const checkGroups = (only: readonly string[] | undefined, path: string, { issues }: NodeContext): void => {
  const known: readonly string[] = choiceValues(HUD_CONTROL_GROUPS);
  only?.forEach((group, i) => {
    if (!known.includes(group)) issues.push({ path: `${path}.only[${i}]`, message: ISSUE.oneOfGot(known, group) });
  });
};

const controlsSpec = (
  value: Record<string, unknown>, path: string, ctx: NodeContext, validateNode: NodeValidator,
): HudControlsSpec | null => {
  const { issues, context } = ctx;
  checkKeys(value, ['type', ...fieldNames(CONTROLS_FIELDS)], path, issues);
  const measured = { ...ctx, context: { ...context, extraNames: [...context.extraNames ?? [], 'keys'] } };
  const own = readFields<Omit<HudControlsSpec, 'type' | 'button'>>(value, CONTROLS_FIELDS, { path, ctx: measured });
  checkGroups(own.only, path, ctx);
  const names = HUD_CONTROL_VARIABLES.map(({ name }) => name);
  const inside = { ...context, insideRepeat: true, extraNames: [...context.extraNames ?? [], ...names] };
  const lookAt = (field: 'button' | 'faceGround' | 'dpadGround'): HudNode | null => {
    const look = value[field];
    if (look === undefined) return null;
    if (isRecord(look)) return validateNode(look, `${path}.${field}`, { ...ctx, context: inside });
    issues.push({ path: `${path}.${field}`, message: ISSUE.object('node') });
    return null;
  };
  const [button, faceGround, dpadGround] = [lookAt('button'), lookAt('faceGround'), lookAt('dpadGround')];
  if (value.button === undefined) issues.push({ path: `${path}.button`, message: ISSUE.missing() });
  return button && {
    type: 'controls', ...own, button, ...(faceGround ? { faceGround } : {}), ...(dpadGround ? { dpadGround } : {}),
  };
};

export { controlsSpec };
