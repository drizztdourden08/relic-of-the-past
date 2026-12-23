/* @layer renderer-components @kind logic */
import { valueAt } from './value-at';
import { PAGES_PATH } from './layout-roots.constants';
import type { HudLayout } from '@rotp/hud';
import type { RootPath } from './layout-roots.type';

const pagePathsOf = (layout: HudLayout, pages: RootPath = PAGES_PATH): readonly RootPath[] => {
  const list = valueAt(layout, pages);
  if (!Array.isArray(list)) return [];
  return list.flatMap((_page, at) => {
    const page = [...pages, at];
    return [page, ...pagePathsOf(layout, [...page, 'pages'])];
  });
};

export { pagePathsOf };
