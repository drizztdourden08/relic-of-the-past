/* @layer bridge-wasm @kind logic */
import { PICTURE_LIGHT } from './picture-light';
import { PICTURE_MAIN } from './picture-main';
import { PICTURE_UNIFORMS } from './picture-uniforms';

const pictureFrag = (isSmall: boolean): string =>
  [PICTURE_UNIFORMS, `const bool IS_SMALL = ${String(isSmall)};`, PICTURE_LIGHT, PICTURE_MAIN].join('\n');

export { pictureFrag };
