/* @layer bridge-wasm @kind types */
import type { Rect } from '../../shadow-casting/joined-land';
import type { BakeRule, GroundBake, GroundPlace } from '../ground-bake';
import type { JoinedGround } from './joined-ground.type';

interface BakeJob {
  rule: BakeRule | null;
  box: Rect;
  publish?: Rect;
}

type KnownPlace = Pick<GroundPlace, 'ground' | 'home' | 'version'>;

interface JoinedState {
  bake: GroundBake | null;
  window: Rect | null;
  laid: ReadonlyMap<number, KnownPlace>;
  jobs: BakeJob[];
  staging?: Pick<GroundBake['layers'], 'baked' | 'under'>;
  isWhole: boolean;
  other: GroundBake | null;
  ahead: { window: Rect; steps: (() => void)[] } | null;
  idle: number;
}

interface LaidParts extends Pick<JoinedState, 'laid'> {
  gl: WebGL2RenderingContext;
  bake: GroundBake;
}

interface BakeMove {
  gl: WebGL2RenderingContext;
  from: GroundBake;
  to: GroundBake;
  before: Rect;
}

interface ShownBakeNow {
  bake: GroundBake;
  window: Rect;
}

interface SteadyBake {
  follow: (joined: JoinedGround) => ShownBakeNow | null;
  rest: (keepsFirst: boolean) => void;
  dispose: () => void;
}

interface JoinedBake extends SteadyBake {
  isOutgrown: (joined: JoinedGround) => boolean;
  now: () => ShownBakeNow | null;
  drop: () => void;
}

export type { BakeJob, BakeMove, JoinedBake, JoinedState, KnownPlace, LaidParts, ShownBakeNow, SteadyBake };
