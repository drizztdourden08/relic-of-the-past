/* @layer bridge-wasm @kind logic */
import { rectShared } from '../../shadow-casting/joined-land';
import type { Box, Layer } from '../../shadow-casting/gl-passes';
import { ENTRY_COUNT } from '../water-ground';
import type { WaterGround } from '../water-ground';
import { numberTexture } from './number-texture';
import type { FieldPasses } from './water-field.type';

const layClasses = (gl: WebGL2RenderingContext, passes: FieldPasses, { kinds, parts = [] }: Pick<WaterGround, 'kinds' | 'parts'>, { target, textures }: { target: Layer; textures: Record<string, WebGLTexture> }): void => {
  const { width, height } = target, box: Box = [0, 0, width, height];
  const run = (own: WaterGround['kinds'], scissor?: readonly [number, number, number, number]): void => {
    const u_kinds = numberTexture(gl, { data: own.classes, width: ENTRY_COUNT, height: 1 });
    passes.classes.run({ target, box, textures: { ...textures, u_kinds }, ...(scissor ? { scissor } : {}) });
    gl.deleteTexture(u_kinds);
  };
  if (parts.length === 0) run(kinds);
  for (const part of parts) {
    const cut = rectShared({ left: 0, top: 0, right: width, bottom: height }, { left: part.left, top: part.top, right: part.left + part.width, bottom: part.top + part.height });
    if (cut) run(part.kinds, [cut.left, cut.top, cut.right - cut.left, cut.bottom - cut.top]);
  }
};

export { layClasses };
