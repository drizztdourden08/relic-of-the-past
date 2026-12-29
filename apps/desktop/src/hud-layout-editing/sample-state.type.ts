/* @layer renderer-components @kind types */
import type { HudNodeContent } from '@app/compounds/HudNodeRenderer';
import type { MapPage } from '@app/game/map-view';
import type { ModernSlot } from '@rotp/game-data';
import type { GlyphPack } from '@rotp/input-mapping';
import type { HudControls, Size } from '@rotp/hud';
import type { EditorPreview } from './preview';

interface EditorSampleState {
  slots: readonly ModernSlot[];
  content: HudNodeContent;
  filledSlots: number[];
  controls: HudControls;
  hearts: number;
  dataScope: Readonly<Record<string, number>>;
  view: Size;
  spritesBase: string;
  mapPage: MapPage | null;
}

interface SampleStateArgs {
  packId: string;
  packs: readonly GlyphPack[];
  slots: readonly ModernSlot[];
  preview: EditorPreview;
}

export type { EditorSampleState, SampleStateArgs };
