/* @layer shared-hud @kind logic */
import { elementKindOf, fieldNames } from '../schema';
import { ISSUE } from './issue-texts';
import { checkKeys } from './validate-box';
import { readFields } from './validate-fields';
import type { HudElementSpec } from '../types/hud-node';
import type { HudElementType } from '../schema';
import type { SpecReader } from './validate-node.type';

const MENU_ONLY: readonly HudElementType[] = ['page', 'snapshot'];

const menuPartSpec = (type: HudElementType): SpecReader => {
  const fields = elementKindOf(type)?.fields ?? [];
  return (value, path, ctx) => {
    checkKeys(value, ['type', ...fieldNames(fields)], path, ctx.issues);
    if (MENU_ONLY.includes(type) && !ctx.menu) {
      ctx.issues.push({ path, message: ISSUE.menuElement(type) });
    }
    const read = readFields<Record<string, unknown>>(value, fields, { path, ctx });
    const isWhole = fields.every(({ name, required }) => !required || read[name] !== undefined);
    return isWhole ? { type, ...read } as HudElementSpec : null;
  };
};

export { menuPartSpec };
