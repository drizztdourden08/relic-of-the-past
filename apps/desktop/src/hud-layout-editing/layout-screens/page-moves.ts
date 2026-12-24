/* @layer renderer-components @kind logic */
import { liftPage, movePage, nestPage } from './page-edits';
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { LayoutChange, RootPath } from '../layout-roots';
import type { PagePlace } from './layout-screens.type';

interface PageMove {
  id: string;
  label: MessageKey;
  allowed: boolean;
  change: LayoutChange;
  lands: RootPath;
}

const DEEPEST_NEST = 5;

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
