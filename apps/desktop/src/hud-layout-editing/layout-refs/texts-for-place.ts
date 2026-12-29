/* @layer renderer-components @kind logic */
import { HUD_ENTRY_TEXTS, HUD_MENU_TEXTS, HUD_NOTICE_TEXTS, HUD_PLAY_TEXTS } from '@rotp/hud';
import { MENU_PLACES } from './layout-refs.constants';
import type { HudVariableDef } from '@rotp/hud';
import type { LayoutPlace } from './layout-refs.type';

const textsForPlace = (place: LayoutPlace, insideRepeat: boolean): readonly HudVariableDef[] => {
  if (place === 'notices') return HUD_NOTICE_TEXTS;
  if (!MENU_PLACES.has(place)) return HUD_PLAY_TEXTS;
  return insideRepeat ? [...HUD_ENTRY_TEXTS, ...HUD_MENU_TEXTS] : HUD_MENU_TEXTS;
};

export { textsForPlace };
