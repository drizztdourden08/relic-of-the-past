/* @layer shared-hud @kind logic */
import { ISSUE } from './issue-texts';
import { shapeColorsAt } from './shape-colors-at';
import { shapeOutlineAt } from './shape-outline-at';
import { checkKeys, oneOf, reportMissing } from './validate-box';
import { validateValue } from './validate-value';
import { FLAT_ONLY_KEYS, SHAPE_KEYS, SHAPE_LOOKS, SHAPES } from './validate-shape-node.constants';
import type { Issues, ValueSite } from './validate-box';
import type { ValueContext } from './validate-value.type';
import type { HudShapeKind, HudShapeSpec } from '../types/hud-shape';

const isHudShapeKind = (value: string): value is HudShapeKind => (SHAPES as readonly string[]).includes(value);

const shapeExtras = (
  value: Record<string, unknown>, shape: HudShapeKind, site: ValueSite,
): Pick<HudShapeSpec, 'armor' | 'bands'> => {
  const { path, issues, context } = site;
  const armor = validateValue(value.armor, `${path}.armor`, issues, context);
  const bands = validateValue(value.bands, `${path}.bands`, issues, context);
  if (shape === 'heart' && value.bands !== undefined) {
    issues.push({ path: `${path}.bands`, message: ISSUE.shapeTakes('magic-bar', 'bands') });
  }
  if (shape === 'magic-bar' && value.armor !== undefined) {
    issues.push({ path: `${path}.armor`, message: ISSUE.shapeTakes('heart', 'armor') });
  }
  return {
    ...(armor !== undefined && shape === 'heart' ? { armor } : {}),
    ...(bands !== undefined && shape === 'magic-bar' ? { bands } : {}),
  };
};

const shapeLook = (
  value: Record<string, unknown>, site: ValueSite,
): Pick<HudShapeSpec, 'look' | 'outline' | 'colors'> => {
  const { path, issues } = site;
  const look = oneOf(value.look, SHAPE_LOOKS, `${path}.look`, issues);
  const outline = shapeOutlineAt(value.outline, { ...site, path: `${path}.outline` });
  const colors = shapeColorsAt(value.colors, `${path}.colors`, issues);
  FLAT_ONLY_KEYS.filter((key) => look !== 'flat' && value[key] !== undefined)
    .forEach((key) => issues.push({ path: `${path}.${key}`, message: ISSUE.lookTakes('flat', key) }));
  return { ...(look ? { look } : {}), ...(outline ? { outline } : {}), ...(colors ? { colors } : {}) };
};

const shapeSpec = (
  value: Record<string, unknown>, path: string, issues: Issues, context: ValueContext,
): HudShapeSpec | null => {
  checkKeys(value, SHAPE_KEYS, path, issues);
  const shape = value.shape;
  if (typeof shape !== 'string' || !isHudShapeKind(shape)) {
    issues.push({ path: `${path}.shape`, message: ISSUE.oneOfGot(SHAPES, shape) });
    return null;
  }

  const site: ValueSite = { path, issues, context };
  const fill = validateValue(value.fill, `${path}.fill`, issues, site.context);
  if (fill === undefined) {
    reportMissing(value.fill, { path: `${path}.fill`, message: ISSUE.needs('shape', 'fill') }, issues);
    return null;
  }
  return { type: 'shape', shape, fill, ...shapeExtras(value, shape, site), ...shapeLook(value, site) };
};

export { shapeSpec };
