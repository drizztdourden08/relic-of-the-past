/* @layer renderer-components @kind logic */
import { valueAt } from './value-at';
import { FILES_PAGES_PATH, PAGES_PATH } from './layout-roots.constants';
import type { HudLayout } from '@rotp/hud';
import type { RootPath } from './layout-roots.type';

const pathsIn = (layout: HudLayout, pages: RootPath): readonly RootPath[] => {
  const list = valueAt(layout, pages);
  if (!Array.isArray(list)) return [];
  return list.flatMap((_page, at) => {
    const page = [...pages, at];
    return [page, ...pathsIn(layout, [...page, 'pages'])];
  });
};

const pagePathsOf = (layout: HudLayout): readonly RootPath[] => [
  ...pathsIn(layout, PAGES_PATH), ...pathsIn(layout, FILES_PAGES_PATH),
];

export { pagePathsOf };
