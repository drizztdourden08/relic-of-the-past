/* @layer shared-hud @kind logic */
import { tabsAt } from './tabs-at';
import { visit } from './visit';
import type { HudMenuState } from '../menu-state.type';
import type { MenuGround } from '../moment.type';
import type { StepPage } from './step-page.type';

const stepPage = (ground: MenuGround, { by, wrap, level: asked }: StepPage, own: number): HudMenuState => {
  const { state } = ground;
  const level = asked ?? own;
  const pages = tabsAt(ground, level);
  const current = state.path[level];
  if (current === undefined || pages.length === 0) return state;
  const at = pages.findIndex(({ id }) => id === current);
  const beyond = at < 0 && by < 0 ? pages.length - 1 : at + by;
  const next = wrap === false ? pages[beyond] : pages[(beyond + pages.length) % pages.length];
  return next ? visit(ground, [...state.path.slice(0, level), next.id], by) : state;
};

export { stepPage };
