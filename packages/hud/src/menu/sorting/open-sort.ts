/* @layer shared-hud @kind logic */
import { chosenSort } from './chosen-sort';
import { hasSorts } from './has-sorts';
import { openLists } from './open-lists';
import type { HudListSort } from '../../types/hud-interact';
import type { LocatedNode, MenuGround } from '../moment.type';

const openSort = (ground: MenuGround, located: LocatedNode | null): HudListSort | undefined => {
  const lists = openLists(ground).filter(hasSorts);
  const list = lists.find(({ from }) => from === located?.list) ?? lists[0];
  return list && chosenSort(list, ground.state);
};

export { openSort };
