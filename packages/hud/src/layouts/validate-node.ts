/* @layer shared-hud @kind logic */
import { ISSUE } from './issue-texts';
import { BOX_KEYS, checkKeys, isRecord, validateBox } from './validate-box';
import { motionParts, validateFlexContainer, validateGridContainer, validateRingContainer } from './validate-container';
import { reactParts } from './validate-fields';
import { SPEC_READERS } from './validate-node.constants';
import type { HudElement, HudElementSpec, HudNode } from '../types/hud-node';
import type { NodeContext } from './node-context.type';
import type { NodeSpecReader } from './validate-node.type';

const specReaders = new Map<unknown, NodeSpecReader>(Object.entries(SPEC_READERS));

const elementSpec = (value: unknown, path: string, ctx: NodeContext): HudElementSpec | null => {
  if (!isRecord(value)) {
    ctx.issues.push({ path, message: ISSUE.object('element') });
    return null;
  }
  const reader = specReaders.get(value.type);
  if (reader) return reader(value, path, ctx, validateNode);
  ctx.issues.push({ path: `${path}.type`, message: ISSUE.unknownType(value.type) });
  return null;
};

const buttonDimWhenEmpty = (spec: HudElementSpec): number[] | undefined => (
  spec.type === 'button' && spec.bind.kind === 'slot' ? [spec.bind.index] : undefined
);

const validateElement = (value: Record<string, unknown>, path: string, ctx: NodeContext): HudElement | null => {
  const { issues, context } = ctx;
  checkKeys(value, [...BOX_KEYS, 'kind', 'element', 'fit'], path, issues);
  if (value.fit !== undefined && value.fit !== 'contain') {
    issues.push({ path: `${path}.fit`, message: ISSUE.containOnly() });
  }
  const spec = elementSpec(value.element, `${path}.element`, ctx);
  if (!spec) return null;
  const motion = motionParts(value, path, issues, context);
  const dimWhenEmpty = buttonDimWhenEmpty(spec);
  return {
    ...validateBox(value, path, issues, context),
    kind: 'element',
    element: spec,
    fit: 'contain',
    ...motion,
    ...reactParts(value, path, ctx),
    ...(dimWhenEmpty ? { dimWhenEmpty } : {}),
  };
};

const validateContainer = (value: Record<string, unknown>, path: string, ctx: NodeContext): HudNode | null => {
  const { layout } = value;
  if (layout === 'grid') return validateGridContainer(value, path, ctx, validateNode);
  if (layout === 'ring') return validateRingContainer(value, path, ctx, validateNode);
  if (layout !== undefined && layout !== 'flex') {
    ctx.issues.push({ path: `${path}.layout`, message: ISSUE.eitherGot("'flex', 'grid'", "'ring'", layout) });
  }
  return validateFlexContainer(value, path, ctx, validateNode);
};

const noteId = (value: Record<string, unknown>, path: string, ctx: NodeContext): void => {
  const id = value.id;
  if (typeof id !== 'string' || !id) return;
  if (ctx.seen.has(id)) ctx.issues.push({ path: `${path}.id`, message: ISSUE.usedTwice(id) });
  ctx.seen.add(id);
};

const validateNode = (value: unknown, path: string, ctx: NodeContext): HudNode | null => {
  if (!isRecord(value)) {
    ctx.issues.push({ path, message: ISSUE.object('node') });
    return null;
  }
  noteId(value, path, ctx);
  if (value.kind === 'container') return validateContainer(value, path, ctx);
  if (value.kind === 'element') return validateElement(value, path, ctx);
  ctx.issues.push({ path: `${path}.kind`, message: ISSUE.eitherGot("'container'", "'element'", value.kind) });
  return null;
};

export { validateNode };
