/* @layer shared-hud @kind logic */
import { chosenSort } from './chosen-sort';
import { hasSorts } from './has-sorts';
import { openLists } from './open-lists';
import type { HudWords } from '../../types/hud-interact';
import type { MenuGround } from '../moment.type';

const sortNames = (ground: MenuGround): [string, HudWords | undefined][] => openLists(ground)
  .filter(hasSorts)
  .map((list): [string, HudWords | undefined] => [`sort.${list.from}`, chosenSort(list, ground.state)?.name])
  .reverse();

export { sortNames };
