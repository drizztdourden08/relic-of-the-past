/* @layer bridge-wasm @kind types */
import type { JoinedBake, JoinedGround } from '../joined-ground';
import type { CoreColors } from '../../hd-water/live-water/live-water.type';
import type { GlPass, Layer } from '../../shadow-casting/gl-passes';
import type { FrameMask, PlainPicture } from '../../shadow-casting/renderer';
import type { BakeKeeper, GroundBake, GroundPlace } from '../ground-bake';
import type { Cut } from '../ground-cuts';
import type { Mover } from '../ground-movers';
import type { SurfaceMap } from '../ground-surfaces';
import type { GroundShade } from '../ground-shade';
import type { WindUniforms } from '../../wind-now';
import type { BladeScene } from '../ground-blades';
import type { SpikeLamp, SpikeScene } from '../ground-spikes';
import type { Press } from '../ground-sway';

interface GroundScene {
  joined?: JoinedGround;
  exit?: JoinedGround;
  isPreparing?: boolean;
  shown: readonly GroundPlace[];
  ahead: readonly GroundPlace[];
  isUnseen: boolean;
  mask: FrameMask;
  colors: CoreColors;
  left: number;
  top: number;
  time: number;
  movers: readonly Mover[];
  footRows: readonly number[];
  wind: WindUniforms;
  isStill: boolean;
  shade: GroundShade;
  cuts: readonly Cut[];
  spikes: SpikeScene | null;
  blades: BladeScene | null;
}

interface ShownBake {
  key: number;
  home: GroundPlace['home'];
  surface: SurfaceMap;
  bake: GroundBake;
  share: number;
}

interface Arrival {
  isLate: boolean;
  since: number | null;
}

interface Arrivals {
  share: (key: number, now: { isReady: boolean; isSeen: boolean; time: number }) => number;
  keep: (keys: readonly number[]) => void;
}

interface SpikeArea {
  bake: GroundBake;
  view: readonly [number, number];
  lamps: readonly SpikeLamp[];
  beat: number;
  scissor?: readonly [number, number, number, number];
}

interface PictureSize {
  width: number;
  height: number;
}

interface ShownLayers {
  bakes: readonly ShownBake[];
  living: WebGLTexture | null;
}

interface Living {
  tuft: GlPass;
  high: GlPass;
  chip: GlPass;
  press: Press;
  layer: Layer | null;
}

interface BladePasses {
  brass: GlPass;
  hedgehog: GlPass;
  sparks: GlPass;
  still: GlPass;
  hub: WebGLTexture;
}

interface GroundTextures {
  picture: WebGLTexture;
  mask: WebGLTexture;
  entries: WebGLTexture;
  palette: WebGLTexture;
  tones: WebGLTexture;
}

interface GroundGl {
  gl: WebGL2RenderingContext;
  quad: WebGLBuffer;
  show: GlPass;
  spikes: GlPass;
  veil: GlPass;
  blades: BladePasses;
  keeper: BakeKeeper;
  joined: JoinedBake;
  joinedRooms: JoinedBake;
  living: Living | null;
  textures: GroundTextures;
}

interface GroundRenderer {
  prepare: (places: readonly GroundPlace[]) => void;
  render: (picture: HTMLCanvasElement | PlainPicture, scene: GroundScene) => boolean;
  dispose: () => void;
}

type FiveBitColor = readonly [red: number, green: number, blue: number];
type FloorInk = 'ground' | 'low' | 'high' | 'black';
type ToneMix = readonly [tone: number, from: FloorInk, to: FloorInk, share: number];

export type { Arrival, Arrivals, BladePasses, FiveBitColor, FloorInk, ToneMix, GroundGl, GroundRenderer, GroundScene, Living, PictureSize, ShownBake, ShownLayers, SpikeArea };
