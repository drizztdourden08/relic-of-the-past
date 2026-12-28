/* @layer renderer-components @kind logic */
import type { HudMenu, HudPanel } from '@rotp/hud';
import { PANELS_ROOT } from './page-trail.constants';

const panelAt = ({ panels = [] }: HudMenu, key: string): HudPanel | undefined => (
  key.startsWith(PANELS_ROOT) ? panels[Number(key.slice(PANELS_ROOT.length).split('.')[0])] : undefined
);

export { panelAt };
