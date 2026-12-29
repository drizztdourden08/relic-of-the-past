/* @layer shared-hud @kind logic */
import { HUD_NODE_FIELDS } from '../../schema';
import { ISSUE } from '../issue-texts';
import { readFields } from './read-fields';
import type { HudElement } from '../../types';
import type { NodeContext } from '../node-context.type';

const reactParts = (
  value: Record<string, unknown>, path: string, ctx: NodeContext,
): Pick<HudElement, 'focus' | 'follows' | 'states'> => {
  (['focus', 'follows'] as const).filter((field) => value[field] !== undefined && !ctx.menu).forEach((field) => {
    ctx.issues.push({ path: `${path}.${field}`, message: ISSUE.menuOnly('cursor') });
  });
  return readFields<Pick<HudElement, 'focus' | 'follows' | 'states'>>(value, HUD_NODE_FIELDS, { path, ctx });
};

export { reactParts };
