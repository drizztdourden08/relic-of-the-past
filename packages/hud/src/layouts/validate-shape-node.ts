/* @layer shared-hud @kind logic */
import { ISSUE } from './issue-texts';
import { shapeColorsAt } from './shape-colors-at';
import { shapeOutlineAt } from './shape-outline-at';
import { shapePicturesAt } from './shape-pictures-at';
import { checkKeys, oneOf, reportMissing } from './validate-box';
import { validateValue } from './validate-value';
import { LOOK_OF_KEY, SHAPE_KEYS, SHAPE_LOOKS, SHAPES } from './validate-shape-node.constants';
import type { SpecReader } from './validate-node.type';
import type { FieldSite } from './validate-fields';
import type { HudShapeKind, HudShapeSpec } from '../types/hud-shape';

const isHudShapeKind = (value: string): value is HudShapeKind => (SHAPES as readonly string[]).includes(value);

const shapeExtras = (
  value: Record<string, unknown>, shape: HudShapeKind, { path, ctx: { issues, context } }: FieldSite,
): Pick<HudShapeSpec, 'armor' | 'bands'> => {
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
  value: Record<string, unknown>, { path, ctx }: FieldSite,
): Pick<HudShapeSpec, 'look' | 'outline' | 'colors' | 'pictures'> => {
  const { issues, context } = ctx;
  const look = oneOf(value.look, SHAPE_LOOKS, `${path}.look`, issues);
  const outline = shapeOutlineAt(value.outline, { path: `${path}.outline`, issues, context });
  const colors = shapeColorsAt(value.colors, `${path}.colors`, issues);
  const pictures = shapePicturesAt(value.pictures, { path: `${path}.pictures`, ctx });
  Object.entries(LOOK_OF_KEY).filter(([key, needed]) => look !== needed && value[key] !== undefined)
    .forEach(([key, needed]) => issues.push({ path: `${path}.${key}`, message: ISSUE.lookTakes(needed, key) }));
  if (look === 'picture' && value.pictures === undefined) {
    issues.push({ path: `${path}.pictures`, message: ISSUE.needs('shape', 'pictures') });
  }
  return {
    ...(look ? { look } : {}), ...(outline ? { outline } : {}), ...(colors ? { colors } : {}), ...(pictures ? { pictures } : {}),
  };
};

const shapeSpec: SpecReader = (value, path, ctx) => {
  const { issues, context } = ctx;
  checkKeys(value, SHAPE_KEYS, path, issues);
  const shape = value.shape;
  if (typeof shape !== 'string' || !isHudShapeKind(shape)) {
    issues.push({ path: `${path}.shape`, message: ISSUE.oneOfGot(SHAPES, shape) });
    return null;
  }

  const fill = validateValue(value.fill, `${path}.fill`, issues, context);
  if (fill === undefined) {
    reportMissing(value.fill, { path: `${path}.fill`, message: ISSUE.needs('shape', 'fill') }, issues);
    return null;
  }
  const site: FieldSite = { path, ctx };
  return { type: 'shape', shape, fill, ...shapeExtras(value, shape, site), ...shapeLook(value, site) };
};

export { shapeSpec };
