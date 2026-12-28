/* @layer renderer-components @kind types */
import type { PadOverlayState } from '@drizztdourden08/brock-input/renderer';
import type { PadLook, PadPart, PadSpot } from '@app/input/pad-art';

interface PadExtraKey { id: string; label: string; pressed: boolean }

interface PadDrawingProps {
  look: PadLook;
  parts: readonly PadPart[];
  state: PadOverlayState;
  label: string;
  extras?: readonly PadExtraKey[];
  className?: string;
}

type PadPartState = PadOverlayState[keyof PadOverlayState];

interface PadPartProps { part: PadPart; spot: PadSpot; state: PadPartState; look: PadLook }

interface PadPartIconProps extends Omit<PadPartProps, 'spot'> { className?: string }

interface PadGlyphProps { part: PadPart; spot: PadSpot }

interface PadExtrasProps { extras: readonly PadExtraKey[] }

interface PlacedExtra extends PadExtraKey { x: number; y: number; width: number }

interface StickTravel { dx: number; dy: number }

export type {
  PadDrawingProps, PadExtraKey, PadExtrasProps, PadGlyphProps, PadPartIconProps, PadPartProps, PadPartState, PlacedExtra, StickTravel,
};
