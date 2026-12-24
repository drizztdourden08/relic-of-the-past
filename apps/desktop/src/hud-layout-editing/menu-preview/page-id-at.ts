/* @layer renderer-components @kind logic */
import type { HudPage } from '@rotp/hud';

const pageIdAt = (pages: readonly HudPage[], [at, ...deeper]: readonly number[]): string | undefined => {
  const page = at === undefined ? undefined : pages[at];
  return page && deeper.length > 0 ? pageIdAt(page.pages ?? [], deeper) : page?.id;
};

export { pageIdAt };
