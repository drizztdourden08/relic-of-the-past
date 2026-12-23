/* @layer shared-hud @kind logic */
import { nodesIn } from '../engine/menu-pass';
import { INNER_ID_MARK } from '../engine/with-parts/with-parts.constants';
import { menuNodes } from './menu-nodes';
import { screenDrawing } from './screen-drawing';
import { MENU_FRAME, REACHED_LISTS } from './shipping.constants';
import type { HudList } from '../types/hud-interact';
import type { HudMenu } from '../types/hud-menu';
import type { HudNode } from '../types/hud-node';
import type { HudReachedList, HudShipProblem } from './shipping.type';

interface DrawnList { id: string; list: HudList; reached: boolean }

const drawnList = (node: HudNode): DrawnList[] => {
  if (node.kind !== 'element' || node.element.type !== 'repeat' || !node.element.list) return [];
  const { child, list } = node.element;
  return [{ id: node.id, list, reached: nodesIn(child).some(({ focus }) => focus !== undefined) }];
};

const showsCloseHint = ({ presses }: HudMenu, lists: readonly DrawnList[]): boolean => presses
  .filter(({ act, hint }) => act.do === 'close' && hint !== undefined)
  .some(({ on }) => lists.some(({ list }) => list.from === 'hints' && (!list.only || list.only.includes(on))));

const missedList = (menu: HudMenu, lists: readonly DrawnList[], list: HudReachedList): HudShipProblem[] => {
  const drawn = lists.filter((one) => one.list.from === list);
  if (drawn.some(({ reached }) => reached)) return [];
  const id = drawn[0]?.id;
  return [{ code: 'entries-not-reached', screen: screenDrawing(menu, id), element: id?.split(INNER_ID_MARK)[0], list }];
};

const menuProblemsOf = (menu: HudMenu): HudShipProblem[] => {
  const lists = menuNodes(menu).flatMap(drawnList);
  return [
    ...REACHED_LISTS.flatMap((list) => missedList(menu, lists, list)),
    ...(showsCloseHint(menu, lists) ? [] : [{ code: 'close-hint-missing', screen: MENU_FRAME } as const]),
  ];
};

export { menuProblemsOf };
