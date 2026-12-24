/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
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
    if (RESERVED_IN_ID.test(id)) issues.push({ path: `${visit.path}.id`, message: ISSUE.idChars() });
    if (onceEach && seen.has(id)) issues.push({ path: `${visit.path}.id`, message: ISSUE.usedTwiceInPart(id) });
    seen.add(id);
  });
};

export { checkIds };
