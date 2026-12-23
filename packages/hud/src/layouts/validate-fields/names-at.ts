/* @layer shared-hud @kind logic */
import { nonEmptyText } from '../validate-box';
import type { FieldSite } from './validate-fields.type';

const namesAt = (raw: unknown, { path, ctx: { issues } }: FieldSite): string[] | undefined => {
  if (!Array.isArray(raw)) { issues.push(`${path}: expected a list of ids`); return undefined; }
  return raw.flatMap((entry: unknown, i) => {
    const name = nonEmptyText(entry);
    if (!name) issues.push(`${path}[${i}]: expected an id`);
    return name ? [name] : [];
  });
};

export { namesAt };
