/* @layer shared-hud @kind logic */
import { elementKindOf, fieldNames } from '../../schema';
import { checkKeys, isRecord, nonEmptyText, numberAt } from '../validate-box';
import { readFields } from '../validate-fields';
import type { HudDataPicture, HudElementSpec } from '../../types/hud-node';
import type { NodeContext } from '../node-context.type';
import type { SpecReader } from '../validate-node.type';

type SpriteSpec = Extract<HudElementSpec, { type: 'sprite' }>;

const SPRITE_FIELDS = elementKindOf('sprite')?.fields ?? [];

const boxSizeAt = (value: unknown, path: string, { issues }: NodeContext): SpriteSpec['box'] => {
  if (value === undefined) return undefined;
  if (!isRecord(value)) { issues.push(`${path}: expected { w, h }`); return undefined; }
  checkKeys(value, ['w', 'h'], path, issues);
  const w = numberAt(value.w, `${path}.w`, issues);
  const h = numberAt(value.h, `${path}.h`, issues);
  if (w === undefined || h === undefined) return undefined;
  if (w <= 0 || h <= 0) { issues.push(`${path}: both w and h must be greater than zero`); return undefined; }
  return { w, h };
};

const dataPictureAt = (
  value: Record<string, unknown>, path: string, { issues, context }: NodeContext,
): HudDataPicture | null => {
  checkKeys(value, ['from', 'name'], path, issues);
  const name = nonEmptyText(value.name);
  if (value.from !== 'data' || !name) {
    issues.push(`${path}: expected a file, or { from: 'data', name } with the name of a picture`);
    return null;
  }
  if (!context.texts?.includes(name)) issues.push(`${path}.name: no picture is called "${name}" here`);
  return { from: 'data', name };
};

const fileAt = (raw: unknown, path: string, ctx: NodeContext): SpriteSpec['file'] | null => {
  if (isRecord(raw)) return dataPictureAt(raw, path, ctx);
  const file = nonEmptyText(raw);
  if (!file) ctx.issues.push(`${path}: a sprite needs a file`);
  return file ? String(raw) : null;
};

const spriteSpec: SpecReader = (value, path, ctx) => {
  checkKeys(value, ['type', ...fieldNames(SPRITE_FIELDS)], path, ctx.issues);
  const file = fileAt(value.file, `${path}.file`, ctx);
  const box = boxSizeAt(value.box, `${path}.box`, ctx);
  if (file === null || (value.box !== undefined && box === undefined)) return null;
  return {
    type: 'sprite', file, ...(box ? { box } : {}),
    ...readFields<Pick<SpriteSpec, 'outline'>>(value, SPRITE_FIELDS, { path, ctx }),
  };
};

export { spriteSpec };
