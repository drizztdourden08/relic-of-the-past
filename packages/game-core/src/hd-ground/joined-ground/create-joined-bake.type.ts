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

interface JoinedBake {
  follow: (joined: JoinedGround) => GroundBake | null;
  dispose: () => void;
}

export type { BakeJob, JoinedBake, JoinedState };
