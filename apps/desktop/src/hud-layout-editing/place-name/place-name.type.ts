/* @layer renderer-components @kind types */
import type { HudLayout, HudWords } from '@rotp/hud';
import type { Translate } from '../translate.type';

interface LayoutPlace { screen: string; element?: string }

interface PlaceNaming {
  layout: HudLayout;
  t: Translate;
  say: (words: HudWords) => string;
}

export type { LayoutPlace, PlaceNaming };
