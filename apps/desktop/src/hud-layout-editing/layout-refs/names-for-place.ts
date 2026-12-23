/* @layer renderer-components @kind logic */
import { HUD_NOTICE_TEXTS, hudMenuNamesFor } from '@rotp/hud';
import { MENU_PLACES } from './layout-refs.constants';
import type { HudMenuNames } from '@rotp/hud';
import type { LayoutPlace } from './layout-refs.type';

const namesForPlace = (place: LayoutPlace, insideRepeat: boolean): HudMenuNames => {
  if (MENU_PLACES.has(place)) return hudMenuNamesFor({ entry: insideRepeat });
  return { extraNames: [], texts: place === 'notices' ? HUD_NOTICE_TEXTS.map(({ name }) => name) : [] };
};

export { namesForPlace };
