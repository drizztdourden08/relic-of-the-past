/* @layer shared-hud @kind logic */
import { holds } from '../holds';
import type { HudPage } from '../../types/hud-menu';

const shownPages = (pages: readonly HudPage[] | undefined, numbers: Readonly<Record<string, number>>): HudPage[] => (
  (pages ?? []).filter((page) => holds(page.when, numbers))
);

export { shownPages };
