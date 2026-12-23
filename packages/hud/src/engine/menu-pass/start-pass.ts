/* @layer shared-hud @kind logic */
import type { MeasureContext } from '../engine.type';
import type { MenuPass } from '../expand.type';

const startPass = ({ menu, words }: MeasureContext): MenuPass | null => (
  menu ? { menu, texts: menu.scope.texts, level: 0, suffix: '', repeats: [], words } : null
);

export { startPass };
