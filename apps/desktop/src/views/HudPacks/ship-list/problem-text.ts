/* @layer renderer-components @kind logic */
import type { HudShipProblem } from '@rotp/hud';
import { elementName } from '@app/hud-layout-editing/place-name';
import { brokenText } from './broken-text';
import { LIST_MARK, NOTICE_NAMES } from './ship-list.constants';
import type { ShipTools } from './ship-list.type';

const untitledKinds = (problems: readonly HudShipProblem[], { text }: ShipTools): string => problems
  .flatMap((problem) => (problem.code === 'notice-untitled' ? [text(NOTICE_NAMES[problem.notice])] : []))
  .join(LIST_MARK);

const listText = (tools: ShipTools, problem: Extract<HudShipProblem, { code: 'entries-not-reached' }>): string => {
  const name = elementName(tools, problem);
  return name === undefined
    ? tools.t('hud-editor:ship.list-missing')
    : tools.t('hud-editor:ship.list-unreached', { name });
};

const problemText = (problems: readonly HudShipProblem[], tools: ShipTools): string | undefined => {
  const { t } = tools;
  const [first] = problems;
  switch (first?.code) {
    case 'broken': return brokenText(tools, first);
    case 'notices-missing': return t('hud-editor:ship.notices-missing');
    case 'notice-untitled': return t('hud-editor:ship.notice-untitled', { kinds: untitledKinds(problems, tools) });
    case 'menu-missing': return t('hud-editor:ship.menu-missing');
    case 'entries-not-reached': return listText(tools, first);
    case 'close-hint-missing': return t('hud-editor:ship.close-missing');
    default: return undefined;
  }
};

export { problemText };
