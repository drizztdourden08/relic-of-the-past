/* @layer shared-hud @kind logic */
import { menuNodes } from './menu-nodes';
import { nodesIn } from './nodes-in';
import { CLOSE_HINT_MISSING, REACHED_LISTS } from './shipping.constants';
import type { HudList } from '../types/hud-interact';
import type { HudMenu } from '../types/hud-menu';
import type { HudNode } from '../types/hud-node';
import type { HudShipProblem } from '../types/hud-notices';

interface DrawnList { list: HudList; reached: boolean }

const drawnList = (node: HudNode): DrawnList[] => {
  if (node.kind !== 'element' || node.element.type !== 'repeat' || !node.element.list) return [];
  const { child, list } = node.element;
  return [{ list, reached: nodesIn(child).some(({ focus }) => focus !== undefined) }];
};

const showsCloseHint = ({ presses }: HudMenu, lists: readonly DrawnList[]): boolean => presses
  .filter(({ act, hint }) => act.do === 'close' && hint !== undefined)
  .some(({ on }) => lists.some(({ list }) => list.from === 'hints' && (!list.only || list.only.includes(on))));

const menuProblemsOf = (menu: HudMenu): HudShipProblem[] => {
  const lists = menuNodes(menu).flatMap(drawnList);
  const reached = new Set(lists.filter((one) => one.reached).map(({ list }) => list.from as string));
  const missed = Object.entries(REACHED_LISTS).filter(([name]) => !reached.has(name));
  return [
    ...missed.map(([, reason]) => ({ path: 'menu.pages', reason })),
    ...(showsCloseHint(menu, lists) ? [] : [{ path: 'menu.presses', reason: CLOSE_HINT_MISSING }]),
  ];
};

export { menuProblemsOf };
