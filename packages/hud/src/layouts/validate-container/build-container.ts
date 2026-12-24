/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import { validateBox } from '../validate-box';
import { reactParts } from '../validate-fields';
import { motionParts } from './motion-parts';
import { validateChildren } from './validate-children';
import type { BuildContainerOptions } from './validate-container.type';

const buildContainer = <Own extends object>({ value, path, ctx, validateNode, own }: BuildContainerOptions<Own>) => {
  const { issues, context } = ctx;
  if (!Array.isArray(value.children)) {
    issues.push({ path: `${path}.children`, message: ISSUE.list() });
    return null;
  }
  const motion = motionParts(value, path, issues, context);
  return {
    ...validateBox(value, path, issues, context),
    kind: 'container' as const,
    ...own,
    ...motion,
    ...reactParts(value, path, ctx),
    children: validateChildren(value, path, ctx, validateNode),
  };
};

export { buildContainer };
