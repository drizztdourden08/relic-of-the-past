/* @layer shared-hud @kind logic */
import { HUD_TABLES } from '../../schema';
import { ISSUE } from '../issue-texts';
import { actionAt } from './action-at';
import { entryContext } from './entry-context';
import { FLAT_READERS } from './flat-readers.constants';
import { listsAt } from './lists-at';
import { objectAt } from './object-at';
import type { HudField } from '../../schema';
import type { FieldReader, FieldSite } from './validate-fields.type';

const tableSite = (field: HudField, site: FieldSite): FieldSite => (
  field.of === 'list' ? { ...site, ctx: { ...site.ctx, context: entryContext(site.ctx.context) } } : site
);

const readObject: FieldReader = (raw, field, site) => (
  field.of && objectAt(raw, HUD_TABLES[field.of], tableSite(field, site), readFields)
);

const readObjects: FieldReader = (raw, field, site) => {
  if (!Array.isArray(raw)) {
    site.ctx.issues.push({ path: site.path, message: ISSUE.list() });
    return undefined;
  }
  return raw.flatMap((entry: unknown, i) => {
    const read = readObject(entry, field, { ...site, path: `${site.path}[${i}]` });
    return read === undefined ? [] : [read];
  });
};

const readField: FieldReader = (raw, field, site) => {
  if (field.type === 'custom' || field.type === 'root') return undefined;
  if (field.type === 'object') return readObject(raw, field, site);
  if (field.type === 'objects') return readObjects(raw, field, site);
  if (field.type === 'lists') return listsAt(raw, site, (entry, at) => readObject(entry, field, at));
  if (field.type === 'action') return actionAt(raw, site, readFields);
  return FLAT_READERS[field.type](raw, field, site);
};

const isRead = ({ type }: HudField): boolean => type !== 'custom' && type !== 'root';

const readFields = <T extends object>(
  value: Record<string, unknown>, fields: readonly HudField[], { path, ctx }: FieldSite,
): Partial<T> => Object.fromEntries(fields.filter(isRead).flatMap((field) => {
  const raw = value[field.name];
  const at = `${path}.${field.name}`;
  if (raw === undefined) {
    if (field.required) ctx.issues.push({ path: at, message: ISSUE.missing() });
    return [];
  }
  const read = readField(raw, field, { path: at, ctx });
  return read === undefined ? [] : [[field.name, read] as const];
})) as Partial<T>;

export { readFields };
