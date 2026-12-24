/* @layer shared-hud @kind logic */
import { HUD_CONTAINER_FIELDS } from '../../schema';
import { checkKeys } from '../validate-box';
import { buildContainer } from './build-container';
import { containerCommon } from './container-common';
import { RING_KEYS } from './validate-container.constants';
import type { HudRingContainer } from '../../types/hud-node';
import type { NodeContext, NodeValidator } from './validate-container.type';

const validateRingContainer = (
  value: Record<string, unknown>, path: string, ctx: NodeContext, validateNode: NodeValidator,
): HudRingContainer | null => {
  checkKeys(value, RING_KEYS, path, ctx.issues);
  return buildContainer({
    value, path, ctx, validateNode,
    own: { layout: 'ring' as const, ...containerCommon(value, path, ctx, HUD_CONTAINER_FIELDS.ring) },
  });
};

export { validateRingContainer };
