/* @layer shared-hud @kind logic */
import { HUD_TABLES, fieldNames } from '../../schema';
import { checkKeys } from '../validate-box';
import { readFields } from '../validate-fields';
import type { FieldSite } from '../validate-fields';

const ownFieldsAt = <T extends object>(
  value: Record<string, unknown>, table: 'menu' | 'page' | 'panel' | 'quick', site: FieldSite,
): T | null => {
  const fields = HUD_TABLES[table];
  checkKeys(value, fieldNames(fields), site.path, site.ctx.issues);
  const own = fields.filter(({ group }) => group !== 'tree');
  const read = readFields<Record<string, unknown>>(value, own, site);
  return own.some(({ name, required }) => required && read[name] === undefined) ? null : read as T;
};

export { ownFieldsAt };
