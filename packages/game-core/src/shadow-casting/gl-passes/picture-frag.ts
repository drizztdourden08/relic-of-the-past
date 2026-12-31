/* @layer bridge-wasm @kind logic */
import { WET_LOOK } from '../../hd-weather/weather-gl';
import { WIND_GLSL } from '../../wind-now';
import type { PictureKind } from './gl-pass.type';
import { PICTURE_LIGHT } from './picture-light';
import { PICTURE_MAIN } from './picture-main';
import { PICTURE_UNIFORMS } from './picture-uniforms';
import { RECEIVE } from './receive';

const pictureFrag = (kind: PictureKind): string => [
  PICTURE_UNIFORMS, `const bool IS_SMALL = ${String(kind === 'small')};`, `const bool IS_LIGHT = ${String(kind === 'light')};`,
  RECEIVE, WIND_GLSL, PICTURE_LIGHT, WET_LOOK, PICTURE_MAIN,
].join('\n');

export { pictureFrag };
