/* @layer bridge-wasm @kind types */
import type { FrameMask } from '../../shadow-casting/renderer';
import type { LandEnd, ShoreBox } from '../../land-end';
import type { GlPass, Layer } from '../../shadow-casting/gl-passes';
import type { GrovePasses } from '../grove';
import type { CrownRoof } from '../crown-roof';
import type { Foot } from '../mist';
import type { GroundTexture } from '../rain-ground';
import type { PuddleInputs } from '../puddles';
import type { WeatherState } from '../weather-now';
import type { WoodsTextures } from '../woods';

interface AirFrame {
  world: readonly [x: number, y: number];
  size: { width: number; height: number };
  drawnBox: readonly [left: number, top: number, right: number, bottom: number];
  goesOn: boolean;
  shores?: readonly ShoreBox[];
}

interface WeatherFrame extends Omit<AirFrame, 'size'> {
  picture: TexImageSource;
  mask: FrameMask;
  state: WeatherState;
  share: number;
  feet: readonly Foot[];
}

interface AirDrawing extends AirFrame {
  gl: WebGL2RenderingContext;
  share: number;
  mask: WebGLTexture;
  lit: WebGLTexture;
  own: WoodsTextures;
  feet: readonly Foot[];
}

interface WeatherRenderer {
  resize: (width: number, height: number) => void;
  render: (frame: WeatherFrame) => void;
  dispose: () => void;
}

interface WetInputs {
  lists: PuddleInputs['lists'];
  vectors: Record<string, readonly number[]>;
  floats: Record<'u_wet' | 'u_pools' | 'u_drops' | 'u_wetTime', number>;
}

type Color = readonly [red: number, green: number, blue: number];

type WeatherPasses = Record<'light' | 'picture' | 'rain' | 'clouds' | 'mist', GlPass>;

interface WeatherGl {
  gl: WebGL2RenderingContext;
  quad: WebGLBuffer;
  passes: WeatherPasses;
  crowns: CrownRoof;
  grove: { isAsked: boolean; passes: GrovePasses | null };
  picture: WebGLTexture;
  mask: WebGLTexture;
  blank: WebGLTexture;
  ground: GroundTexture;
  own: WoodsTextures;
  lit: Layer | null;
  landEnd: LandEnd;
  whole: Layer | null;
}

export type { AirDrawing, AirFrame, Color, WeatherFrame, WeatherGl, WeatherPasses, WeatherRenderer, WetInputs };
