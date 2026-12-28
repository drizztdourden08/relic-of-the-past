/* @layer shared-hud @kind logic */
import { hasSorts } from './has-sorts';
import { listsOf } from './lists-of';
import { openLists } from './open-lists';
import type { HudList } from '../../types/hud-interact';
import type { HudPage } from '../../types/hud-menu';
import type { HudContainer } from '../../types/hud-node';
import type { MenuGround } from '../moment.type';

const rootsWithin = (pages: readonly HudPage[]): HudContainer[] => (
  pages.flatMap(({ root, pages: below }) => [...(root ? [root] : []), ...rootsWithin(below ?? [])])
);

const sortedList = (ground: MenuGround, name: string): HudList | undefined => (
  [
    ...openLists(ground),
    ...[...rootsWithin(ground.menu.pages), ...(ground.menu.panels ?? []).map(({ root }) => root)].flatMap(listsOf),
  ]
    .find((list) => list.from === name && hasSorts(list))
);

export { sortedList };
