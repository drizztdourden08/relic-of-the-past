/* @layer bridge-wasm @kind logic */
import { fitLayer } from '../gl-passes';
import type { Layer } from '../gl-passes';
import type { Renderer } from './renderer-state.type';
import { UNIT_BOX } from './renderer.constants';

const drawSoft = (renderer: Renderer, small: Layer): { soft: Layer; glow: Layer } => {
  const { gl, layers, passes } = renderer;
  const { width, height } = small;
  const halfWidth = Math.ceil(width / 2), halfHeight = Math.ceil(height / 2);
  const softAcross = layers.softAcross = fitLayer(gl, layers.softAcross, width, height);
  const soft = layers.soft = fitLayer(gl, layers.soft, width, height);
  const glowAcross = layers.glowAcross = fitLayer(gl, layers.glowAcross, halfWidth, halfHeight);
  const glow = layers.glow = fitLayer(gl, layers.glow, halfWidth, halfHeight);
  const blur = (target: Layer, source: Layer, step: readonly [number, number], bright: number): void =>
    passes.blur.run({ target, box: UNIT_BOX, textures: { u_source: source.texture }, vectors: { u_step: step }, floats: { u_bright: bright } });
  blur(softAcross, small, [0.42 / width, 0], 0);
  blur(soft, softAcross, [0, 0.42 / height], 0);
  blur(glowAcross, small, [1.5 / halfWidth, 0], 1);
  blur(glow, glowAcross, [0, 1.5 / halfHeight], 0);
  return { soft, glow };
};

export { drawSoft };
