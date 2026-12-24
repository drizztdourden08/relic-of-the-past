/* @layer shared-hud @kind logic */
import { checkKeys, isRecord, nonEmptyText } from './validate-box';
import { SHAPE_COLOR_KEYS } from './validate-shape-node.constants';
import type { Issues } from './validate-box';
import type { HudShapeColors } from '../types/hud-shape';

const shapeColorsAt = (value: unknown, path: string, issues: Issues): HudShapeColors | undefined => {
  if (value === undefined) return undefined;
  if (!isRecord(value)) {
    issues.push(`${path}: expected { fill, empty, rim }`);
    return undefined;
  }
  checkKeys(value, SHAPE_COLOR_KEYS, path, issues);
  const [fill = '', empty = '', rim = ''] = SHAPE_COLOR_KEYS.map((key) => {
    const color = nonEmptyText(value[key]);
    if (!color) issues.push(`${path}.${key}: expected a colour string`);
    return color;
  });
  return fill && empty && rim ? { fill, empty, rim } : undefined;
};

export { shapeColorsAt };
