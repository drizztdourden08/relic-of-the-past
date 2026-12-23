/* @layer renderer-components @kind logic */
import type { HudPage } from '@rotp/hud';

const alwaysShown = ({ when: _when, ...page }: HudPage): HudPage => page;

const showPages = (pages: readonly HudPage[], [at, ...deeper]: readonly number[]): HudPage[] =>
  pages.map((page, index) => {
    if (index !== at) return page;
    const shown = alwaysShown(page);
    return shown.pages ? { ...shown, pages: showPages(shown.pages, deeper) } : shown;
  });

export { showPages };
