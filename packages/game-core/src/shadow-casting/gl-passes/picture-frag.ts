/* @layer bridge-wasm @kind logic */
import type { PictureKind } from './gl-pass.type';
import { PICTURE_LIGHT } from './picture-light';
import { PICTURE_MAIN } from './picture-main';
import { PICTURE_UNIFORMS } from './picture-uniforms';

const pictureFrag = (kind: PictureKind): string =>
  [PICTURE_UNIFORMS, `const bool IS_SMALL = ${String(kind === 'small')};`, `const bool IS_LIGHT = ${String(kind === 'light')};`, PICTURE_LIGHT, PICTURE_MAIN].join('\n');

export { pictureFrag };
