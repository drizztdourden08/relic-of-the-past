/* @layer renderer-components @kind types */
import type { ModernBindings } from '@rotp/game-data';
import type { GlyphPack } from '@rotp/input-mapping';
import type { HudLayout, HudMenuLayoutInput, HudMenuVeil, HudWordsReader, PlacedNode } from '@rotp/hud';
import type { HudMenuDrawing } from '@app/compounds/HudNodeRenderer';
import type { PlacedLayout } from '@app/views/HudLayoutView/HudLayoutView.type';
import type { CurrentRoot } from '../layout-roots';
import type { EditorPreview } from '../preview';
import type { EditorSampleState } from '../sample-state.type';
import type { MenuTrouble } from './trouble';

interface MenuShot {
  placed: readonly PlacedNode[];
  focus: string | null;
  numbers: Readonly<Record<string, number>>;
  veil: HudMenuVeil | undefined;
}

type MenuLook = { shot: MenuShot; trouble: null } | { shot: null; trouble: MenuTrouble };

interface PreviewGlyphs {
  core: ModernBindings['core'] | null;
  packId: string;
  packs: readonly GlyphPack[];
}

interface StageArgs {
  layout: HudLayout;
  root: CurrentRoot;
  sample: EditorSampleState;
  words: HudWordsReader;
  preview: EditorPreview;
  glyphs: PreviewGlyphs;
}

interface MenuPreviewArgs extends StageArgs { input: HudMenuLayoutInput }

interface MenuPreview {
  placed: PlacedLayout;
  drawing: HudMenuDrawing | undefined;
  numbers: MenuShot['numbers'];
  trouble: MenuTrouble | null;
}

export type { MenuLook, MenuPreview, MenuPreviewArgs, MenuShot, PreviewGlyphs, StageArgs };
