/* @layer shared-hud @kind logic */
import { fieldNames } from '../../schema';
import { checkKeys, isRecord } from '../validate-box';
import type { HudField } from '../../schema';
import type { FieldSite, FieldsReader } from './validate-fields.type';

const objectAt = (
  raw: unknown, fields: readonly HudField[], site: FieldSite, read: FieldsReader,
): Record<string, unknown> | undefined => {
  const { path, ctx: { issues } } = site;
  if (!isRecord(raw)) { issues.push(`${path}: expected { ${fieldNames(fields).join(', ')} }`); return undefined; }
  checkKeys(raw, fieldNames(fields), path, issues);
  const value = read(raw, fields, site);
  return fields.some(({ name, required }) => required && value[name] === undefined) ? undefined : value;
};

export { objectAt };
