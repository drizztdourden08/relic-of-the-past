/* @layer renderer-components @kind logic */
import { freshName } from '../field-values';
import { PANELS_PATH, withLayoutValue } from '../layout-roots';
import { newContainer } from '../new-node';
import type { HudLayout, HudPanel } from '@rotp/hud';
import type { LayoutChange } from '../layout-roots';
import { SLIDE } from './panels.constants';

const blankPanel = (panels: readonly HudPanel[]): HudPanel => ({
  id: freshName('panel', panels.map(({ id }) => id)),
  enter: SLIDE,
  exit: SLIDE,
  root: { ...newContainer('column'), justify: 'center', align: 'start', size: { w: 'fill', h: 'fill' } },
});

const addPanel: LayoutChange = (layout: HudLayout) => {
  const panels = layout.menu?.panels ?? [];
  return withLayoutValue(layout, PANELS_PATH, [...panels, blankPanel(panels)]);
};

export { addPanel };
