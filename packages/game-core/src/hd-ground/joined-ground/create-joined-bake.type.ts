/* @layer bridge-wasm @kind types */
import type { Layer } from '../../shadow-casting/gl-passes';
import type { Rect } from '../../shadow-casting/joined-land';
import type { BakeRule, GroundBake, GroundPlace } from '../ground-bake';
import type { JoinedGround } from './joined-ground.type';

interface BakeJob {
  rule: BakeRule | null;
  box: Rect;
}

interface JoinedState {
  bake: GroundBake | null;
  window: Rect | null;
  laid: ReadonlyMap<number, Pick<GroundPlace, 'ground' | 'version'>>;
  jobs: BakeJob[];
  isWhole: boolean;
  spares: Map<string, Layer>;
}

interface LaidParts extends Pick<JoinedState, 'laid'> {
  gl: WebGL2RenderingContext;
  bake: GroundBake;
  hasMoved: boolean;
}

interface BakeMove extends Pick<JoinedState, 'spares'> {
  gl: WebGL2RenderingContext;
  bake: GroundBake;
}

interface JoinedBake {
  follow: (joined: JoinedGround) => GroundBake | null;
  dispose: () => void;
}

export type { BakeJob, BakeMove, JoinedBake, JoinedState, LaidParts };
