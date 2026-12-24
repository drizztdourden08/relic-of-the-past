/* @layer shared-hud @kind logic */
import { ISSUE } from './issue-texts';
import { checkKeys, isRecord, nonEmptyText } from './validate-box';
import { SHAPE_COLOR_KEYS } from './validate-shape-node.constants';
import type { Issues } from './validate-box';
import type { HudShapeColors } from '../types/hud-shape';

const shapeColorsAt = (value: unknown, path: string, issues: Issues): HudShapeColors | undefined => {
  if (value === undefined) return undefined;
  if (!isRecord(value)) {
    issues.push({ path, message: ISSUE.shape('{ fill, empty, rim }') });
    return undefined;
  }
  checkKeys(value, SHAPE_COLOR_KEYS, path, issues);
  const [fill = '', empty = '', rim = ''] = SHAPE_COLOR_KEYS.map((key) => {
    const color = nonEmptyText(value[key]);
    if (!color) issues.push({ path: `${path}.${key}`, message: ISSUE.text('colour') });
    return color;
  });
  return fill && empty && rim ? { fill, empty, rim } : undefined;
};

export { shapeColorsAt };
