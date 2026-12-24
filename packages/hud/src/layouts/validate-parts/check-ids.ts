/* @layer shared-hud @kind logic */
import { isRecord } from '../validate-box';
import { RESERVED_IN_ID } from './validate-parts.constants';
import type { Issues } from '../validate-box';
import type { Visit } from './validate-parts.type';

const idAt = ({ value }: Visit): string | null => (
  isRecord(value) && typeof value.kind === 'string' && typeof value.id === 'string' ? value.id : null
);

const checkIds = (visits: readonly Visit[], issues: Issues, onceEach: boolean): void => {
  const seen = new Set<string>();
  visits.forEach((visit) => {
    const id = idAt(visit);
    if (id === null) return;
    if (RESERVED_IN_ID.test(id)) issues.push(`${visit.path}.id: an id cannot hold a dot, a # or a /`);
    if (onceEach && seen.has(id)) issues.push(`${visit.path}.id: '${id}' is used more than once in this part`);
    seen.add(id);
  });
};

export { checkIds };
