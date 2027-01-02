/* @layer bridge-wasm @kind logic */
import { FOOT_DROPS } from '../../hd-weather/puddles/foot-drops-glsl';
import { SURFACE_CALM } from './surface-calm';
import { SURFACE_FALL_BODY } from './surface-fall-body';
import { SURFACE_FALL_SHAPE } from './surface-fall-shape';
import { SURFACE_FALLS } from './surface-falls';
import { SURFACE_MAIN } from './surface-main';
import { SURFACE_MIRROR } from './surface-mirror';
import { SURFACE_PIXEL } from './surface-pixel';
import { SURFACE_POOL } from './surface-pool';
import { SURFACE_RIM } from './surface-rim';
import { SURFACE_SEASON } from './surface-season';
import { SURFACE_SWELL } from './surface-swell';
import { SURFACE_UNIFORMS } from './surface-uniforms';
import { SURFACE_WATER } from './surface-water';
import { SURFACE_WAVES } from './surface-waves';
import { SURFACE_WHIRL } from './surface-whirl';

const surfaceFrag = (isRelief: boolean): string => [
  SURFACE_UNIFORMS, `const bool IS_RELIEF = ${String(isRelief)};`,
  SURFACE_WAVES, SURFACE_PIXEL, SURFACE_SEASON, SURFACE_SWELL, SURFACE_POOL, SURFACE_WATER, SURFACE_MIRROR, SURFACE_WHIRL, SURFACE_CALM, SURFACE_RIM, SURFACE_FALL_SHAPE, SURFACE_FALL_BODY, SURFACE_FALLS, FOOT_DROPS, SURFACE_MAIN,
].join('\n');

export { surfaceFrag };
