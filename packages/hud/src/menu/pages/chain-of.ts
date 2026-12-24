/* @layer shared-hud @kind logic */
import type { HudPage } from '../../types/hud-menu';

const chainOf = (pages: readonly HudPage[], path: readonly string[]): HudPage[] => {
  const [id, ...rest] = path;
  const page = pages.find((one) => one.id === id);
  return page ? [page, ...chainOf(page.pages ?? [], rest)] : [];
};

export { chainOf };
