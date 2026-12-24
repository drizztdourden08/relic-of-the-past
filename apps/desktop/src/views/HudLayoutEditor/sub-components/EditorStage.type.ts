/* @layer renderer-components @kind types */
import type { HudMenuDrawing } from '@app/compounds/HudNodeRenderer';
import type { EditorSampleState } from '@app/hud-layout-editing/sample-state.type';
import type { NodeEdits } from '@app/hud-layout-editing/node-edits.type';
import type { StageFrame } from '@app/hud-layout-editing/stage-view';
import type { HudLayout, HudWordsReader, PlacedNode } from '@rotp/hud';

interface EditorStageProps {
  placed: readonly PlacedNode[];
  drawn: readonly PlacedNode[];
  shown: readonly PlacedNode[];
  sample: EditorSampleState;
  words: HudWordsReader;
  menu: HudMenuDrawing | undefined;
  ground: string;
  doc: HudLayout;
  edits: NodeEdits;
  frame: StageFrame;
  showGrid: boolean;
}

export type { EditorStageProps };
