/* @layer bridge-wasm @kind logic */
import type { BakeRule, BakeWork, PixelBox } from './ground-bake.type';

const runRule = ({ passes, bake, home }: BakeWork, { pass, to, reads }: BakeRule, scissor: PixelBox): void => {
  const { width, height, kinds, surface, hasSand, layers } = bake;
  const textures: Record<string, WebGLTexture> = pass === 'sort' ? { u_kinds: kinds } : { u_surface: surface, ...Object.fromEntries(reads.map((name) => [`u_${name}`, layers[name].texture])) };
  passes[pass].run({ target: layers[to], box: [0, 0, width, height], scissor, textures, vectors: { u_size: [width, height], u_home: home }, floats: { u_hasSand: hasSand ? 1 : 0 } });
};

export { runRule };
