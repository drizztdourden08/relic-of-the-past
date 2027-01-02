/* @layer bridge-wasm @kind types */
import type { CoreColors } from '../../hd-water/live-water/live-water.type';
import type { GlPass, Layer } from '../../shadow-casting/gl-passes';
import type { FrameMask } from '../../shadow-casting/renderer';
import type { SeasonShares } from '../../seasons/season-calendar';
import type { Topping } from '../snow-cap';
import type { CoverField } from '../snow-field';
import type { CoverKind, SnowLand } from '../snow-land';

type Tone = readonly [red: number, green: number, blue: number];

interface ShownCover {
  land: SnowLand;
  field: CoverField | null;
}

interface SnowScene {
  paletteOf?: ((area: number) => Uint16Array | null) | null;
  covers: readonly ShownCover[];
  cover: CoverKind;
  amount: number;
  shares: SeasonShares;
  sun: readonly [x: number, y: number, rise: number];
  isMarked: boolean;
  feet: readonly number[];
  sinks: readonly number[];
  toppings: readonly Topping[];
  mask: FrameMask;
  colors: CoreColors;
  left: number;
  top: number;
}

interface LandTextures {
  hold: WebGLTexture;
  look: WebGLTexture;
}

interface SnowGl {
  gl: WebGL2RenderingContext;
  quad: WebGLBuffer;
  measure: GlPass;
  show: GlPass;
  picture: WebGLTexture;
  mask: WebGLTexture;
  entries: WebGLTexture;
  palette: WebGLTexture;
  untouched: WebGLTexture;
  lands: Map<SnowLand, LandTextures>;
  fields: Map<CoverField, WebGLTexture>;
  depth: Layer | null;
}

interface SnowRenderer {
  render: (picture: HTMLCanvasElement, scene: SnowScene) => boolean;
  dispose: () => void;
}

interface CoverRun {
  depth: Layer;
  isFirst: boolean;
  scissor?: readonly [x: number, y: number, width: number, height: number];
}

export type { CoverRun, LandTextures, ShownCover, SnowGl, SnowRenderer, SnowScene, Tone };
