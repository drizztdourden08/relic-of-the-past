/* @layer renderer-hud @kind logic */
import type { MinimapSettings } from '@rotp/features';
import type { HudMapSource } from '@rotp/hud';
import { CORNER_NUMBERS, SHAPE_NUMBERS, SHOWN, ZOOM_REACH } from './minimap-source.constants';

interface MinimapPlace { byTouch: boolean; isOutside: boolean; inDungeon: boolean }

const shownOf = (wish: MinimapSettings['minimap'], { byTouch, isOutside, inDungeon }: MinimapPlace): number => {
  if (wish === 'hud') return byTouch ? SHOWN.no : SHOWN.usual;
  if (wish === 'outside') return isOutside ? SHOWN.asked : SHOWN.no;
  if (wish === 'dungeons') return inDungeon ? SHOWN.asked : SHOWN.no;
  return wish === 'on' ? SHOWN.asked : SHOWN.no;
};

const minimapSource = (settings: MinimapSettings, place: MinimapPlace): HudMapSource => ({
  shown: shownOf(settings.minimap, place),
  corner: CORNER_NUMBERS[settings.minimapCorner],
  shape: SHAPE_NUMBERS[settings.minimapShape],
  size: settings.minimapSize,
  reach: ZOOM_REACH[settings.minimapZoom],
  strength: settings.minimapStrength,
  hasName: settings.minimapSigns.includes('name'),
});

export { minimapSource };
