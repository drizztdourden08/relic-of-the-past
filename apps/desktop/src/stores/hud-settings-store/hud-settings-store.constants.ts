/* @layer renderer-stores @kind constants */
import type { MinimapSettings } from '@rotp/features';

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

export { USUAL_MINIMAP };
