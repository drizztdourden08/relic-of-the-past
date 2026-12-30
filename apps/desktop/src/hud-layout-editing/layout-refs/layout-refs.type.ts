/* @layer renderer-components @kind types */
import type { HudLayout, HudPart, HudWords } from '@rotp/hud';
import type { Translate } from '../translate.type';

type LayoutPlace = 'screen' | 'notices' | 'streamer' | 'menu' | 'quick' | 'files';

interface LayoutRef { id: string; name: string }

interface LayoutRefs {
  place: LayoutPlace;
  nodes: readonly LayoutRef[];
  screenNodes: readonly LayoutRef[];
  pages: readonly LayoutRef[];
  panels: readonly LayoutRef[];
  choices: readonly LayoutRef[];
  palette: Readonly<Record<string, string>>;
  parts: Readonly<Record<string, HudPart>>;
}

interface LayoutRefsInput {
  layout: HudLayout;
  rootKey: string;
  place?: LayoutPlace;
  t: Translate;
  say: (words: HudWords) => string;
}

export type { LayoutPlace, LayoutRef, LayoutRefs, LayoutRefsInput };
