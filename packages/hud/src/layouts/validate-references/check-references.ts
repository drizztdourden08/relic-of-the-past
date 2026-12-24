/* @layer shared-hud @kind logic */
import { PALETTE_MARK, TEXT_FIELDS } from '../../engine/with-palette/with-palette.constants';
import { ISSUE } from '../issue-texts';
import { isRecord } from '../validate-box';
import { COMMENT_KEY } from '../validate-box/validate-box.constants';
import { checkLinks } from './check-links';
import type { ReferenceSite } from './validate-references.type';

const checkColor = (raw: string, { path, issues, known }: ReferenceSite): void => {
  if (!raw.startsWith(PALETTE_MARK)) return;
  const name = raw.slice(PALETTE_MARK.length);
  if (!known.colors.has(name)) issues.push({ path, message: ISSUE.noColour(name) });
};

const checkReferences = (raw: unknown, site: ReferenceSite): void => {
  const { path } = site;
  if (typeof raw === 'string') { checkColor(raw, site); return; }
  if (Array.isArray(raw)) {
    raw.forEach((entry: unknown, i) => checkReferences(entry, { ...site, path: `${path}[${i}]` }));
    return;
  }
  if (!isRecord(raw)) return;
  checkLinks(raw, site);
  Object.entries(raw).forEach(([key, inner]) => {
    if (key === COMMENT_KEY || TEXT_FIELDS.has(key)) return;
    checkReferences(inner, { ...site, path: `${path}.${key}` });
  });
};

export { checkReferences };
