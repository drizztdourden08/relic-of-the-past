/* @layer renderer-hud @kind types */
import type { RefObject } from 'react';
import type { HudCountdownSource, HudWordsReader, MeasureContext, PlacedNode, Rect, Size } from '@rotp/hud';
import type { ModernBindings, SlotAssignment, SlotIndex } from '@rotp/game-data';
import type { HudMapView } from '../../compounds/HudMap';
import type { HudCountdownContent, HudNodeContent, HudVitalsContent } from '../../compounds/HudNodeRenderer';

interface HudLayoutViewProps {
  showAllChips?: boolean;
  slideTransform?: string;
  slideTransition?: string;
}

interface CountdownContent {
  countdown: HudCountdownContent;
  source: HudCountdownSource;
}

interface HudViewport {
  containerRef: RefObject<HTMLDivElement | null>;
  scale: number;
  view: Size;
  isMeasured: boolean;
}

interface PlacedLayout {
  all: readonly PlacedNode[];
  buttons: readonly PlacedNode[];
  rest: readonly PlacedNode[];
  bands: readonly (readonly PlacedNode[])[];
  bounds: Rect | null;
}

interface PlayHudNodes extends Pick<PlacedLayout, 'buttons' | 'rest'> {
  opacity: number;
}

interface ControlSchemeSlice {
  bindings: ModernBindings | null;
  assignments: Record<SlotIndex, SlotAssignment>;
}

interface VitalsContent {
  vitals: HudVitalsContent;
  hearts: number;
  spritesBase: string;
}

interface HudDrawing {
  signature: string;
  ctx: MeasureContext;
  art: {
    content: HudNodeContent;
    spritesBase: string;
    dataScope: Record<string, number>;
    scale: number;
    words: HudWordsReader;
  };
}

interface Minimap {
  scope: Record<string, number>;
  around: HudMapView | null;
  placeName: string;
}

export type {
  ControlSchemeSlice, CountdownContent, HudDrawing, HudLayoutViewProps, HudViewport, Minimap, PlacedLayout, PlayHudNodes,
  VitalsContent,
};
