/* @layer shared-hud @kind logic */
import { HUD_CONTAINER_FIELDS } from '../../schema';
import { ISSUE } from '../issue-texts';
import { checkKeys, extentAt, oneOf } from '../validate-box';
import { buildContainer } from './build-container';
import { containerCommon } from './container-common';
import { GRID_JUSTIFY_ITEMS, GRID_KEYS } from './validate-container.constants';
import type { Extent, HudGridContainer } from '../../types/hud-node';
import type { Issues } from '../validate-box';
import type { ValueContext } from '../validate-value.type';
import type { NodeContext, NodeValidator } from './validate-container.type';

const tracksAt = (tracks: readonly unknown[], path: string, issues: Issues, context: ValueContext): Extent[] =>
  tracks
    .map((track, i) => extentAt(track, `${path}[${i}]`, issues, context))
    .filter((track): track is NonNullable<typeof track> => track !== undefined);

const rowsAt = (value: Record<string, unknown>, path: string, issues: Issues, context: ValueContext): Extent[] | undefined => {
  if (value.rows !== undefined && !Array.isArray(value.rows)) {
    issues.push({ path: `${path}.rows`, message: ISSUE.listOf('extents') });
  }
  return Array.isArray(value.rows) ? tracksAt(value.rows, `${path}.rows`, issues, context) : undefined;
};

const validateGridContainer = (
  value: Record<string, unknown>, path: string, ctx: NodeContext, validateNode: NodeValidator,
): HudGridContainer | null => {
  const { issues, context } = ctx;
  checkKeys(value, GRID_KEYS, path, issues);
  if (!Array.isArray(value.columns) || value.columns.length === 0) {
    issues.push({ path: `${path}.columns`, message: ISSUE.atLeastOne('column') });
    return null;
  }
  const columns = tracksAt(value.columns, `${path}.columns`, issues, context);
  if (columns.length !== value.columns.length) return null;
  const rows = rowsAt(value, path, issues, context);
  const common = containerCommon(value, path, ctx, HUD_CONTAINER_FIELDS.grid);
  const justifyItems = oneOf(value.justifyItems, GRID_JUSTIFY_ITEMS, `${path}.justifyItems`, issues);
  const alignItems = oneOf(value.alignItems, GRID_JUSTIFY_ITEMS, `${path}.alignItems`, issues);
  return buildContainer({
    value, path, ctx, validateNode,
    own: {
      layout: 'grid' as const,
      columns,
      ...(rows?.length ? { rows } : {}),
      ...common,
      ...(justifyItems ? { justifyItems } : {}),
      ...(alignItems ? { alignItems } : {}),
    },
  });
};

export { validateGridContainer };
