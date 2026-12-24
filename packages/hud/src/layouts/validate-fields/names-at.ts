/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import { nonEmptyText } from '../validate-box';
import type { FieldSite } from './validate-fields.type';

const namesAt = (raw: unknown, { path, ctx: { issues } }: FieldSite): string[] | undefined => {
  if (!Array.isArray(raw)) { issues.push({ path, message: ISSUE.listOf('ids') }); return undefined; }
  return raw.flatMap((entry: unknown, i) => {
    const name = nonEmptyText(entry);
    if (!name) issues.push({ path: `${path}[${i}]`, message: ISSUE.text('id') });
    return name ? [name] : [];
  });
};

export { namesAt };
