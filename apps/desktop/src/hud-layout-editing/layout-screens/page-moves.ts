/* @layer renderer-components @kind logic */
import { liftPage } from './lift-page';
import { movePage } from './move-page';
import { nestPage } from './nest-page';
import { DEEPEST_NEST } from './page-moves.constants';
import type { PagePlace } from './layout-screens.type';
import type { PageMove } from './page-moves.type';

const pageMoves = (place: PagePlace, before: number): readonly PageMove[] => {
  const { list, index, count } = place;
  const parent = list.slice(0, -1);
  return [
    {
      id: 'up', label: 'hud-editor:screens.page.up', allowed: index > 0,
      change: movePage(place, index - 1), lands: [...list, index - 1],
    },
    {
      id: 'down', label: 'hud-editor:screens.page.down', allowed: index < count - 1,
      change: movePage(place, index + 1), lands: [...list, index + 1],
    },
    {
      id: 'nest', label: 'hud-editor:screens.page.nest', allowed: index > 0 && list.length < DEEPEST_NEST,
      change: nestPage(place), lands: [...list, index - 1, 'pages', before],
    },
    {
      id: 'lift', label: 'hud-editor:screens.page.lift', allowed: list.length > 2,
      change: liftPage(place), lands: [...parent.slice(0, -1), Number(parent.at(-1)) + 1],
    },
  ];
};

export { pageMoves };
