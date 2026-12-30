/* @layer shared-hud @kind logic */
import { ENTRY_MARK } from '../../engine/with-parts/with-parts.constants';
import { ISSUE } from '../issue-texts';
import { isRecord } from '../validate-box';
import { PANEL_ACTIONS } from './validate-references.constants';
import type { ReferenceSite } from './validate-references.type';

const checkNode = (raw: unknown, path: string, { issues, known }: ReferenceSite): void => {
  if (typeof raw !== 'string' || !raw) return;
  const [id = ''] = raw.split(ENTRY_MARK);
  if (!known.nodes.has(id)) issues.push({ path, message: ISSUE.noNode(id) });
};

const checkAction = (record: Record<string, unknown>, site: ReferenceSite): void => {
  const { path, issues, known } = site;
  if (record.do === 'focus') checkNode(record.to, `${path}.to`, site);
  if (record.do === 'page' && typeof record.to === 'string' && !known.pages.has(record.to)) {
    issues.push({ path: `${path}.to`, message: ISSUE.noPage(record.to) });
  }
  if (PANEL_ACTIONS.has(record.do) && typeof record.panel === 'string' && !known.panels.has(record.panel)) {
    issues.push({ path: `${path}.panel`, message: ISSUE.noPanel(record.panel) });
  }
};

const checkChoice = ({ do: action, choice }: Record<string, unknown>, { path, issues, known }: ReferenceSite): void => {
  if (action !== 'step-choice' || typeof choice !== 'string' || known.choices.has(choice)) return;
  issues.push({ path: `${path}.choice`, message: ISSUE.noChoice(choice) });
};

const checkPlayHud = (raw: unknown, { path, issues, known }: ReferenceSite): void => {
  if (!Array.isArray(raw)) return;
  raw.forEach((id: unknown, i) => {
    if (typeof id === 'string' && !known.screen.has(id)) {
      issues.push({ path: `${path}.playHud[${i}]`, message: ISSUE.noScreenNode(id) });
    }
  });
};

const checkLinks = (record: Record<string, unknown>, site: ReferenceSite): void => {
  const { path } = site;
  if (record.type === 'link') {
    checkNode(record.from, `${path}.from`, site);
    checkNode(record.to, `${path}.to`, site);
    checkNode(record.hero, `${path}.hero`, site);
  }
  if (isRecord(record.neighbours)) {
    Object.entries(record.neighbours).forEach(([side, id]) => checkNode(id, `${path}.neighbours.${side}`, site));
  }
  checkNode(record.outside, `${path}.outside`, site);
  checkAction(record, site);
  checkChoice(record, site);
  checkPlayHud(record.playHud, site);
};

export { checkLinks };
