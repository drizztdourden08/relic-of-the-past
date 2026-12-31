/* @layer bridge-wasm @kind types */
import type { Rect } from '../../shadow-casting/joined-land';
import type { GroundPlace } from '../ground-bake';

interface JoinedPart extends GroundPlace {
  palette: Uint16Array;
}

interface JoinedGround {
  window: Rect;
  parts: readonly JoinedPart[];
}

export type { JoinedGround, JoinedPart };
