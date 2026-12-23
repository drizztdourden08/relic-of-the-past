/* @layer shared-hud @kind logic */
import { siblingsAt } from './siblings-at';
import { visit } from './visit';
import type { HudAction } from '../../types/hud-interact';
import type { HudMenuState } from '../menu-state.type';
import type { MenuGround } from '../moment.type';

type StepPage = Extract<HudAction, { do: 'step-page' }>;

const stepPage = (ground: MenuGround, { by, wrap, level: asked }: StepPage, own: number): HudMenuState => {
  const { state } = ground;
  const level = asked ?? own;
  const pages = siblingsAt(ground, level);
  const at = pages.findIndex(({ id }) => id === state.path[level]);
  if (at < 0) return state;
  const beyond = at + by;
  const next = wrap === false ? pages[beyond] : pages[(beyond + pages.length) % pages.length];
  return next ? visit(ground, [...state.path.slice(0, level), next.id]) : state;
};

export { stepPage };
