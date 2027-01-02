/* @layer renderer-stores @kind constants */
import type { MinimapSettings } from '@rotp/features';
import type { OriginalHudLook } from './hud-settings-store.type';

const USUAL_MINIMAP: MinimapSettings = {
  minimap: 'off',
  minimapShape: 'hud',
  minimapCorner: 'bottom-right',
  minimapSize: 12,
  minimapZoom: 'middle',
  minimapStrength: 90,
  minimapSigns: ['doors', 'caves', 'stairs', 'chests', 'name'],
  minimapTurns: false,
};

const USUAL_LOOK: OriginalHudLook = {
  itemByHearts: false, noLifeWord: false, tightMenu: false, brackets: false, bottlesApart: false, itemColors: false,
};

export { USUAL_LOOK, USUAL_MINIMAP };
