/* @layer shared-hud @kind logic */
import { ISSUE } from './issue-texts';
import { checkKeys, isRecord, numberAt, oneOf } from './validate-box';
import { readFields, wordsAt } from './validate-fields';
import { paintAt, widthColorAt } from './validate-style';
import { validateValue } from './validate-value';
import { ALIGN, FONT_FAMILIES, PAD, SPRITE_SETS, TEXT_FIELDS, TEXT_KEYS } from './validate-text-node.constants';
import type { Issues } from './validate-box';
import type { HudFontFamily, HudTextFace, HudTextFormat, HudTextSpec } from '../types/hud-text';
import type { NodeContext } from './node-context.type';
import type { TextPaintFragment, TextPaintParts } from './validate-text-node.type';

const formatAt = (value: unknown, path: string, issues: Issues): HudTextFormat | undefined => {
  if (value === undefined) return undefined;
  if (!isRecord(value)) { issues.push({ path, message: ISSUE.shape('{ digits?, pad? }') }); return undefined; }
  checkKeys(value, ['digits', 'pad'], path, issues);
  const digits = numberAt(value.digits, `${path}.digits`, issues);
  if (digits !== undefined && (!Number.isInteger(digits) || digits < 1)) {
    issues.push({ path: `${path}.digits`, message: ISSUE.wholeFromOne() });
  }
  const pad: HudTextFormat['pad'] = oneOf(value.pad, PAD, `${path}.pad`, issues);
  return { ...(digits !== undefined ? { digits } : {}), ...(pad ? { pad } : {}) };
};

const spriteFaceAt = (value: Record<string, unknown>, path: string, issues: Issues): HudTextFace | undefined => {
  checkKeys(value, ['from', 'set'], path, issues);
  if (typeof value.set !== 'string' || !(SPRITE_SETS as readonly string[]).includes(value.set)) {
    issues.push({ path: `${path}.set`, message: ISSUE.oneOfGot(SPRITE_SETS, value.set) });
    return undefined;
  }
  return { from: 'sprite', set: value.set as 'hud-digits' | 'pause-letters' };
};

const fontFaceAt = (value: Record<string, unknown>, path: string, issues: Issues): HudTextFace | undefined => {
  checkKeys(value, ['from', 'family', 'size', 'weight'], path, issues);
  if (typeof value.family !== 'string' || !(FONT_FAMILIES as readonly string[]).includes(value.family)) {
    issues.push({ path: `${path}.family`, message: ISSUE.oneOfGot(FONT_FAMILIES, value.family) });
    return undefined;
  }
  const size = numberAt(value.size, `${path}.size`, issues);
  if (size === undefined || size <= 0) {
    issues.push({ path: `${path}.size`, message: ISSUE.aboveZero() });
    return undefined;
  }
  const weight = numberAt(value.weight, `${path}.weight`, issues);
  return {
    from: 'font', family: value.family as HudFontFamily, size, ...(weight !== undefined ? { weight } : {}),
  };
};

const faceAt = (value: unknown, path: string, issues: Issues): HudTextFace | undefined => {
  if (!isRecord(value)) { issues.push({ path, message: ISSUE.needs('text', 'face') }); return undefined; }
  if (value.from === 'sprite') return spriteFaceAt(value, path, issues);
  if (value.from === 'font') return fontFaceAt(value, path, issues);
  issues.push({ path: `${path}.from`, message: ISSUE.eitherGot("'sprite'", "'font'", value.from) });
  return undefined;
};

const textValueAt = (raw: unknown, path: string, ctx: NodeContext): HudTextSpec['value'] | undefined => {
  if (raw === undefined) ctx.issues.push({ path, message: ISSUE.needs('text', 'value') });
  if (typeof raw === 'string' || (isRecord(raw) && raw.from === undefined)) return wordsAt(raw, { path, ctx });
  return validateValue(raw, path, ctx.issues, ctx.context);
};

const paintParts = ({ color, stroke, underline, align, tracking }: TextPaintParts): TextPaintFragment => ({
  ...(color !== undefined ? { color } : {}),
  ...(stroke ? { stroke } : {}),
  ...(underline ? { underline } : {}),
  ...(align ? { align } : {}),
  ...(tracking !== undefined ? { tracking } : {}),
});

const textSpec = (value: Record<string, unknown>, path: string, ctx: NodeContext): HudTextSpec | null => {
  const { issues, context } = ctx;
  checkKeys(value, TEXT_KEYS, path, issues);
  const textValue = textValueAt(value.value, `${path}.value`, ctx);
  if (textValue === undefined) return null;
  const format = formatAt(value.format, `${path}.format`, issues);
  const face = faceAt(value.face, `${path}.face`, issues);
  if (!face) return null;
  const color = paintAt(value.color, `${path}.color`, issues, { context });
  const stroke = widthColorAt(value.stroke, `${path}.stroke`, issues, context);
  const underline = widthColorAt(value.underline, `${path}.underline`, issues, context);
  const align: 'start' | 'center' | 'end' | undefined = oneOf(value.align, ALIGN, `${path}.align`, issues);
  const tracking = numberAt(value.tracking, `${path}.tracking`, issues);
  return {
    type: 'text',
    value: textValue,
    ...(format && Object.keys(format).length ? { format } : {}),
    face,
    ...paintParts({ color, stroke, underline, align, tracking }),
    ...readFields<Pick<HudTextSpec, 'letterCase' | 'slant' | 'even' | 'wrap' | 'lines'>>(value, TEXT_FIELDS, { path, ctx }),
  };
};

export { textSpec };
