/* @layer shared-hud @kind logic */
import { elementKindOf, fieldNames } from '../../schema';
import { ISSUE } from '../issue-texts';
import { checkKeys, isRecord } from '../validate-box';
import { entryContext, readFields } from '../validate-fields';
import { validateValue } from '../validate-value';
import { exprAt } from './expr-at';
import type { NodeContext, NodeValidator } from '../validate-container';
import type { HudRepeatSpec } from '../../types/hud-node';

const REPEAT_FIELDS = elementKindOf('repeat')?.fields ?? [];

type RepeatSource = Pick<HudRepeatSpec, 'count' | 'list'>;

const listSource = (value: Record<string, unknown>, path: string, ctx: NodeContext): RepeatSource | null => {
  const { issues, menu } = ctx;
  if (value.count !== undefined) issues.push({ path, message: ISSUE.countAndList() });
  if (!menu) issues.push({ path: `${path}.list`, message: ISSUE.menuOnly('lists') });
  const { list } = readFields<RepeatSource>(value, REPEAT_FIELDS, { path, ctx });
  return list ? { list } : null;
};

const countSource = (value: Record<string, unknown>, path: string, ctx: NodeContext): RepeatSource | null => {
  const { issues, context, menu } = ctx;
  if (value.count === undefined) {
    issues.push({ path: `${path}.count`, message: menu ? ISSUE.countOrListNeeded() : ISSUE.countNeeded() });
    return null;
  }
  const count = validateValue(value.count, `${path}.count`, issues, context);
  return count === undefined ? null : { count };
};

const repeatSpec = (
  value: Record<string, unknown>, path: string, ctx: NodeContext, validateNode: NodeValidator,
): HudRepeatSpec | null => {
  const { issues, context } = ctx;
  checkKeys(value, ['type', ...fieldNames(REPEAT_FIELDS)], path, issues);
  const fromList = value.list !== undefined;
  const source = (fromList ? listSource : countSource)(value, path, ctx);
  const inner = fromList ? entryContext(context) : { ...context, insideRepeat: true };
  const item = value.item !== undefined ? exprAt(value.item, `${path}.item`, issues, inner) : undefined;
  if (!isRecord(value.child)) {
    issues.push({ path: `${path}.child`, message: ISSUE.needs('repeat', 'child') });
    return null;
  }
  const child = validateNode(value.child, `${path}.child`, { ...ctx, context: inner });
  if (!source || !child || (value.item !== undefined && item === undefined)) return null;
  return { type: 'repeat', ...source, ...(item ? { item } : {}), child };
};

export { repeatSpec };
