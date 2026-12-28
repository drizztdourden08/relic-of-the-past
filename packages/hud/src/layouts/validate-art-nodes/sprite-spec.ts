/* @layer shared-hud @kind logic */
import { fieldNames } from '../../schema';
import { isHudArt } from '../../data/art';
import { ISSUE } from '../issue-texts';
import { artFileAt, checkKeys, isRecord, nonEmptyText, numberAt } from '../validate-box';
import { readFields } from '../validate-fields';
import { SPRITE_FIELDS } from './sprite-spec.constants';
import type { HudDataPicture } from '../../types/hud-node';
import type { NodeContext } from '../node-context.type';
import type { SpecReader } from '../validate-node.type';
import type { SpriteSpec } from './sprite-spec.type';

const boxSizeAt = (value: unknown, path: string, { issues }: NodeContext): SpriteSpec['box'] => {
  if (value === undefined) return undefined;
  if (!isRecord(value)) { issues.push({ path, message: ISSUE.shape('{ w, h }') }); return undefined; }
  checkKeys(value, ['w', 'h'], path, issues);
  const w = numberAt(value.w, `${path}.w`, issues);
  const h = numberAt(value.h, `${path}.h`, issues);
  if (w === undefined || h === undefined) return undefined;
  if (w <= 0 || h <= 0) { issues.push({ path, message: ISSUE.bothAboveZero() }); return undefined; }
  return { w, h };
};

const dataPictureAt = (
  value: Record<string, unknown>, path: string, { issues, context }: NodeContext,
): HudDataPicture | null => {
  checkKeys(value, ['from', 'name'], path, issues);
  const name = nonEmptyText(value.name);
  if (value.from !== 'data' || !name) {
    issues.push({ path, message: ISSUE.fileOrPicture() });
    return null;
  }
  if (!context.texts?.includes(name)) issues.push({ path: `${path}.name`, message: ISSUE.noPicture(name) });
  return { from: 'data', name };
};

const fileAt = (raw: unknown, path: string, ctx: NodeContext): SpriteSpec['file'] | null => {
  if (isRecord(raw)) return dataPictureAt(raw, path, ctx);
  const file = nonEmptyText(raw);
  if (!file) ctx.issues.push({ path, message: ISSUE.needs('sprite', 'file') });
  if (file && isHudArt(file)) return artFileAt(file, path, ctx.issues) ?? null;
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
