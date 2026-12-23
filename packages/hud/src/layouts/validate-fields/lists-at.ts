/* @layer shared-hud @kind logic */
import type { HudList } from '../../types';
import type { FieldSite } from './validate-fields.type';

type ListReader = (raw: unknown, site: FieldSite) => unknown;

const twiceAt = (lists: readonly HudList[], { path, ctx: { issues } }: FieldSite): boolean => {
  const names = lists.map(({ from }) => from);
  const twice = names.flatMap((name, i) => (names.indexOf(name) === i ? [] : [{ name, i }]));
  for (const { name, i } of twice) issues.push(`${path}[${i}].from: the list "${name}" is already shown, use each list once`);
  return twice.length > 0;
};

const listsAt = (raw: unknown, site: FieldSite, read: ListReader): HudList | HudList[] | undefined => {
  if (!Array.isArray(raw)) return read(raw, site) as HudList | undefined;
  if (raw.length === 0) { site.ctx.issues.push(`${site.path}: expected at least one list`); return undefined; }
  const lists = raw.map((entry: unknown, i) => read(entry, { ...site, path: `${site.path}[${i}]` }) as HudList | undefined);
  const known = lists.filter((list) => list !== undefined);
  return twiceAt(known, site) || known.length < lists.length ? undefined : known;
};

export { listsAt };
