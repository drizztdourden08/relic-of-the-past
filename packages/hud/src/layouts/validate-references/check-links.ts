/* @layer shared-hud @kind logic */
import { isRecord } from '../validate-box';
import type { ReferenceSite } from './validate-references.type';

const ENTRY_MARK = '#';

const checkNode = (raw: unknown, path: string, { issues, known }: ReferenceSite): void => {
  if (typeof raw !== 'string' || !raw) return;
  const [id = ''] = raw.split(ENTRY_MARK);
  if (!known.nodes.has(id)) issues.push(`${path}: there is no node called '${id}' here`);
};

const checkAction = (record: Record<string, unknown>, site: ReferenceSite): void => {
  const { path, issues, known } = site;
  if (record.do === 'focus') checkNode(record.to, `${path}.to`, site);
  if (record.do === 'page' && typeof record.to === 'string' && !known.pages.has(record.to)) {
    issues.push(`${path}.to: there is no page called '${record.to}'`);
  }
};

const checkPlayHud = (raw: unknown, { path, issues, known }: ReferenceSite): void => {
  if (!Array.isArray(raw)) return;
  raw.forEach((id: unknown, i) => {
    if (typeof id === 'string' && !known.screen.has(id)) {
      issues.push(`${path}.playHud[${i}]: the screen has no node called '${id}'`);
    }
  });
};

const checkLinks = (record: Record<string, unknown>, site: ReferenceSite): void => {
  const { path } = site;
  if (record.type === 'link') {
    checkNode(record.from, `${path}.from`, site);
    checkNode(record.to, `${path}.to`, site);
  }
  if (isRecord(record.neighbours)) {
    Object.entries(record.neighbours).forEach(([side, id]) => checkNode(id, `${path}.neighbours.${side}`, site));
  }
  checkAction(record, site);
  checkPlayHud(record.playHud, site);
};

export { checkLinks };
