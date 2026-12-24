/* @layer shared-hud @kind logic */
import { HUD_CONTAINER_FIELDS } from '../../schema';
import { ISSUE } from '../issue-texts';
import { checkKeys, oneOf } from '../validate-box';
import { buildContainer } from './build-container';
import { containerCommon } from './container-common';
import { ALIGN, DIRECTIONS, FLEX_KEYS, JUSTIFY } from './validate-container.constants';
import type { HudFlexContainer } from '../../types/hud-node';
import type { NodeContext, NodeValidator } from './validate-container.type';

const validateFlexContainer = (
  value: Record<string, unknown>, path: string, ctx: NodeContext, validateNode: NodeValidator,
): HudFlexContainer | null => {
  const { issues } = ctx;
  checkKeys(value, FLEX_KEYS, path, issues);
  const direction = oneOf(value.direction, DIRECTIONS, `${path}.direction`, issues);
  if (!direction) {
    if (value.direction === undefined) {
      issues.push({ path: `${path}.direction`, message: ISSUE.needs('flex', 'direction') });
    }
    return null;
  }
  const common = containerCommon(value, path, ctx, HUD_CONTAINER_FIELDS.flex);
  if (value.wrap !== undefined && typeof value.wrap !== 'boolean') {
    issues.push({ path: `${path}.wrap`, message: ISSUE.trueFalse() });
  }
  const justify = oneOf(value.justify, JUSTIFY, `${path}.justify`, issues);
  const align = oneOf(value.align, ALIGN, `${path}.align`, issues);
  return buildContainer({
    value, path, ctx, validateNode,
    own: {
      direction,
      ...common,
      ...(justify ? { justify } : {}),
      ...(align ? { align } : {}),
      ...(typeof value.wrap === 'boolean' ? { wrap: value.wrap } : {}),
    },
  });
};

export { validateFlexContainer };
