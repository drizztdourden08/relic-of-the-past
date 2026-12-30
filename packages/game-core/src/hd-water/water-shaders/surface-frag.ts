/* @layer bridge-wasm @kind logic */
import { SURFACE_MAIN } from './surface-main';
import { SURFACE_UNIFORMS } from './surface-uniforms';
import { SURFACE_WATER } from './surface-water';
import { SURFACE_WAVES } from './surface-waves';

const surfaceFrag = (isRelief: boolean): string =>
  [SURFACE_UNIFORMS, `const bool IS_RELIEF = ${String(isRelief)};`, SURFACE_WAVES, SURFACE_WATER, SURFACE_MAIN].join('\n');

export { surfaceFrag };
