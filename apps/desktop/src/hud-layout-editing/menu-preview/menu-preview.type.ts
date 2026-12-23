/* @layer renderer-components @kind types */
import type { ModernBindings } from '@rotp/game-data';
import type { GlyphPack } from '@rotp/input-mapping';
import type { HudLayout, HudMenuVeil, HudWordsReader, PlacedNode } from '@rotp/hud';
import type { HudMenuDrawing } from '@app/compounds/HudNodeRenderer';
import type { PlacedLayout } from '@app/views/HudLayoutView/HudLayoutView.type';
import type { CurrentRoot } from '../layout-roots';
import type { EditorPreview } from '../preview';
import type { EditorSampleState } from '../sample-state.type';

interface MenuShot {
  placed: readonly PlacedNode[];
  focus: string | null;
  numbers: Readonly<Record<string, number>>;
  veil: HudMenuVeil | undefined;
}

interface PreviewGlyphs {
  core: ModernBindings['core'] | null;
  packId: string;
  packs: readonly GlyphPack[];
}

interface MenuPreviewArgs {
  layout: HudLayout;
  root: CurrentRoot;
  sample: EditorSampleState;
  words: HudWordsReader;
  preview: EditorPreview;
  glyphs: PreviewGlyphs;
}

interface MenuPreview {
  placed: PlacedLayout;
  drawing: HudMenuDrawing;
  numbers: MenuShot['numbers'];
}

export type { MenuPreview, MenuPreviewArgs, MenuShot, PreviewGlyphs };
