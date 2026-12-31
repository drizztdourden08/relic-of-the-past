/* @layer bridge-wasm @kind logic */
import type { BakeRule, BakeWork, PixelBox } from './ground-bake.type';

const runRule = ({ gl, passes, bake, home }: BakeWork, { pass, to, reads, isAside = false }: BakeRule, scissor: PixelBox): void => {
  const { width, height, kinds, surface, hasSand, isRoom, layers } = bake;
  const textures: Record<string, WebGLTexture> = pass === 'sort' ? { u_kinds: kinds } : { u_surface: surface, ...Object.fromEntries(reads.map((name) => [`u_${name}`, layers[name].texture])) };
  if (isAside) gl.colorMask(false, false, true, false);
  passes[pass].run({ target: layers[to], box: [0, 0, width, height], scissor, textures, vectors: { u_size: [width, height], u_home: home }, floats: { u_isAside: isAside ? 1 : 0, u_hasSand: hasSand ? 1 : 0, u_isRoom: isRoom ? 1 : 0 } });
  if (isAside) gl.colorMask(true, true, true, true);
};

export { runRule };
