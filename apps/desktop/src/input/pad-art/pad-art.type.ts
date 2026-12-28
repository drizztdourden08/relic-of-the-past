/* @layer renderer-lib @kind types */
import type {
  ControllerSilhouetteAnchorSet, ControllerSlotId, OverlaySlotView,
} from '@drizztdourden08/brock-input/renderer';

type PadLook = 'xbox' | 'playstation' | 'nintendo' | 'gamecube' | 'snes' | 'generic';

type PadPart = OverlaySlotView;

type PadTweaks = Readonly<Partial<Record<ControllerSlotId, Pick<PadPart, 'nudge' | 'scale'>>>>;

interface PadBox { x: number; y: number; w: number; h: number }

interface PadShape {
  outline: string;
  anchors: ControllerSilhouetteAnchorSet;
  box: PadBox;
  tweaks?: PadTweaks;
}

interface PadSpot { x: number; y: number; r: number }

interface PadSpotArgs { part: Pick<PadPart, 'anchor' | 'nudge' | 'scale'>; shape: PadShape }

interface PadPartsArgs {
  look: PadLook;
  has: (position: string) => boolean;
  glyphOf: (position: string) => string;
  nameOf: (position: string) => string;
}

interface PartDef { anchor: ControllerSlotId; kind: PadPart['kind']; position: string }

export type { PadBox, PadLook, PadPart, PadPartsArgs, PadShape, PadSpot, PadSpotArgs, PadTweaks, PartDef };
