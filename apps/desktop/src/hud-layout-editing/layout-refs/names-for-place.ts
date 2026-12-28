/* @layer renderer-components @kind logic */
import { HUD_CONTROL_VARIABLES, HUD_NOTICE_TEXTS, hudMenuNamesFor } from '@rotp/hud';
import { MENU_PLACES } from './layout-refs.constants';
import type { HudMenuNames } from '@rotp/hud';
import type { LayoutPlace } from './layout-refs.type';

const namesForPlace = (place: LayoutPlace, insideRepeat: boolean): HudMenuNames => {
  const perButton = insideRepeat ? HUD_CONTROL_VARIABLES.map(({ name }) => name) : [];
  if (MENU_PLACES.has(place)) {
    const { extraNames, texts } = hudMenuNamesFor({ entry: insideRepeat });
    return { extraNames: [...extraNames, ...perButton], texts };
  }
  return { extraNames: perButton, texts: place === 'notices' ? HUD_NOTICE_TEXTS.map(({ name }) => name) : [] };
};

export { namesForPlace };
