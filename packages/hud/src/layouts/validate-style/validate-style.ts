/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import { checkKeys, isRecord, oneOf } from '../validate-box';
import { validateValue } from '../validate-value';
import { cornerAt } from './corner-at';
import { frameAt } from './frame-at';
import { paintAt } from './paint-at';
import { shareAt } from './share-at';
import { stretchedAt } from './stretched-at';
import { textureAt } from './texture-at';
import { widthColorAt } from './width-color-at';
import {
  BORDER_SIDES, BORDER_STYLES, SHADOW_KEYS, SIDES_SHAPE, STYLE_KEYS, TINT_MODES,
} from './validate-style.constants';
import type { StyleParts } from './validate-style.type';
import type { Issues } from '../validate-box';
import type { ValueContext } from '../validate-value.type';
import type {
  HudBorder, HudBorderSides, HudBoxStyle, HudOutline, HudRadius, HudShadow, HudTint,
} from '../../types/hud-style';

const borderSidesAt = (value: unknown, path: string, issues: Issues): HudBorderSides | undefined => {
  if (value === undefined) return undefined;
  if (!isRecord(value)) { issues.push({ path, message: ISSUE.shape(SIDES_SHAPE) }); return undefined; }
  checkKeys(value, BORDER_SIDES, path, issues);
  const sides: HudBorderSides = {};
  BORDER_SIDES.forEach((side) => {
    const { [side]: drawn } = value;
    if (drawn === undefined) return;
    if (typeof drawn !== 'boolean') { issues.push({ path: `${path}.${side}`, message: ISSUE.trueFalse() }); return; }
    sides[side] = drawn;
  });
  return sides;
};

const borderAt = (value: unknown, path: string, issues: Issues, context: ValueContext = {}): HudBorder | undefined => {
  if (value === undefined) return undefined;
  if (!isRecord(value)) { issues.push({ path, message: ISSUE.shape('{ width, color }') }); return undefined; }
  checkKeys(value, ['width', 'color', 'style', 'sides'], path, issues);
  const width = validateValue(value.width, `${path}.width`, issues, context);
  const color = paintAt(value.color, `${path}.color`, issues, { required: true, context });
  const style = oneOf(value.style, BORDER_STYLES, `${path}.style`, issues);
  const sides = borderSidesAt(value.sides, `${path}.sides`, issues);
  if (width === undefined || color === undefined) return undefined;
  return { width, color, ...(style ? { style } : {}), ...(sides ? { sides } : {}) };
};

const radiusAt = (value: unknown, path: string, issues: Issues, context: ValueContext = {}): HudRadius | undefined => {
  if (value === undefined) return undefined;
  if (Array.isArray(value)) {
    if (value.length !== 4) { issues.push({ path, message: ISSUE.oneOrFour() }); return undefined; }
    const corners = value.map((corner, i) => validateValue(corner, `${path}[${i}]`, issues, context));
    if (corners.some((corner) => corner === undefined)) return undefined;
    return corners as HudRadius;
  }
  return validateValue(value, path, issues, context);
};

const insetOf = (value: Record<string, unknown>, path: string, issues: Issues): { inset?: boolean } => {
  if (value.inset !== undefined && typeof value.inset !== 'boolean') {
    issues.push({ path: `${path}.inset`, message: ISSUE.trueFalse() });
  }
  return typeof value.inset === 'boolean' ? { inset: value.inset } : {};
};

const shadowEntryAt = (value: unknown, path: string, issues: Issues, context: ValueContext = {}): HudShadow | undefined => {
  if (!isRecord(value)) { issues.push({ path, message: ISSUE.shape('{ x, y, blur, color }') }); return undefined; }
  checkKeys(value, SHADOW_KEYS, path, issues);
  const x = validateValue(value.x, `${path}.x`, issues, context);
  const y = validateValue(value.y, `${path}.y`, issues, context);
  const blur = validateValue(value.blur, `${path}.blur`, issues, context);
  const spread = validateValue(value.spread, `${path}.spread`, issues, context);
  const color = paintAt(value.color, `${path}.color`, issues, { required: true, context });
  const opacity = shareAt(value.opacity, `${path}.opacity`, issues, context);
  const inset = insetOf(value, path, issues);
  if (x === undefined || y === undefined || blur === undefined || color === undefined) return undefined;
  return {
    x, y, blur, ...(spread !== undefined ? { spread } : {}), color, ...(opacity !== undefined ? { opacity } : {}), ...inset,
  };
};

const shadowAt = (value: unknown, path: string, issues: Issues, context: ValueContext = {}): HudShadow[] | undefined => {
  if (value === undefined) return undefined;
  if (!Array.isArray(value)) { issues.push({ path, message: ISSUE.listOf('shadows') }); return undefined; }
  return value
    .map((entry, i) => shadowEntryAt(entry, `${path}[${i}]`, issues, context))
    .filter((entry): entry is HudShadow => entry !== undefined);
};

const outlineAt = (value: unknown, path: string, issues: Issues, context: ValueContext = {}): HudOutline | undefined =>
  widthColorAt(value, path, issues, context);

const tintAt = (value: unknown, path: string, issues: Issues, context: ValueContext = {}): HudTint | undefined => {
  if (value === undefined) return undefined;
  if (!isRecord(value)) { issues.push({ path, message: ISSUE.shape('{ color }') }); return undefined; }
  checkKeys(value, ['color', 'mode', 'amount'], path, issues);
  const color = paintAt(value.color, `${path}.color`, issues, { required: true, context });
  const mode = oneOf(value.mode, TINT_MODES, `${path}.mode`, issues);
  const amount = value.amount !== undefined
    ? validateValue(value.amount, `${path}.amount`, issues, context) : undefined;
  if (color === undefined) return undefined;
  return { color, ...(mode ? { mode } : {}), ...(amount !== undefined ? { amount } : {}) };
};

const clipOf = (value: Record<string, unknown>, path: string, issues: Issues): { clip?: boolean } => {
  if (value.clip !== undefined && typeof value.clip !== 'boolean') {
    issues.push({ path: `${path}.clip`, message: ISSUE.trueFalse() });
  }
  return typeof value.clip === 'boolean' ? { clip: value.clip } : {};
};

const artFragment = ({ picture, texture }: StyleParts): HudBoxStyle => ({
  ...(picture ? { picture } : {}),
  ...(texture ? { texture } : {}),
});

const styleFragment = (parts: StyleParts): HudBoxStyle => {
  const { background, border, radius, corner, shadow, outline, tint, frame } = parts;
  return {
    ...artFragment(parts),
    ...(background !== undefined ? { background } : {}),
    ...(border ? { border } : {}),
    ...(radius !== undefined ? { radius } : {}),
    ...(shadow?.length ? { shadow } : {}),
    ...(outline ? { outline } : {}),
    ...(tint ? { tint } : {}),
    ...(corner ? { corner } : {}),
    ...(frame ? { frame } : {}),
  };
};

const validateStyle = (value: unknown, path: string, issues: Issues, context: ValueContext = {}): HudBoxStyle | undefined => {
  if (value === undefined) return undefined;
  if (!isRecord(value)) { issues.push({ path, message: ISSUE.object('style') }); return undefined; }
  checkKeys(value, STYLE_KEYS, path, issues);
  const parts: StyleParts = {
    background: paintAt(value.background, `${path}.background`, issues, { context }),
    corner: cornerAt(value.corner, `${path}.corner`, issues),
    frame: frameAt(value.frame, `${path}.frame`, issues, context),
    picture: stretchedAt(value.picture, `${path}.picture`, issues, context),
    texture: textureAt(value.texture, `${path}.texture`, issues, context),
    border: borderAt(value.border, `${path}.border`, issues, context),
    radius: radiusAt(value.radius, `${path}.radius`, issues, context),
    shadow: shadowAt(value.shadow, `${path}.shadow`, issues, context),
    outline: outlineAt(value.outline, `${path}.outline`, issues, context),
    tint: tintAt(value.tint, `${path}.tint`, issues, context),
  };
  const clip = clipOf(value, path, issues);
  return { ...styleFragment(parts), ...clip };
};

export { validateStyle };
