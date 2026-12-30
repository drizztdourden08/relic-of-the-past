/* @layer bridge-wasm @kind logic */
import { createPass } from '../../shadow-casting/gl-passes/create-pass';
import { createTexture } from '../../webgl/gl-helpers';
import { PATCH_SIDE } from '../sword-glow.constants';
import type { BladeNow, Point } from '../sword-glow.type';
import { BLADE_FRAG } from './blade-frag';
import { createSparkPoints } from './create-spark-points';

interface BladeDraw {
  now: BladeNow;
  picture: WebGLTexture;
  mask: WebGLTexture;
  view: { width: number; height: number };
  world: Point;
  time: number;
  strength: number;
  isCalm: boolean;
}

interface BladePass {
  draw: (draw: BladeDraw) => void;
  dispose: () => void;
}

const SPARK_POWER = { least: 0.25, share: 0.75 } as const;

const createBladePass = (gl: WebGL2RenderingContext, quad: WebGLBuffer): BladePass | null => {
  const pass = createPass(gl, quad, BLADE_FRAG), points = createSparkPoints(gl), texture = createTexture(gl);
  if (!pass || !points) return null;

  const shine = ({ now: { blade, patch, look, power }, picture, mask, view, time, strength, isCalm }: BladeDraw): void => {
    if (!blade || !patch) return;
    const { data, left, top } = patch, { hilt, tip } = blade;
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG8, PATCH_SIDE, PATCH_SIDE, 0, gl.RG, gl.UNSIGNED_BYTE, data);
    pass.run({
      target: { framebuffer: null, width: gl.drawingBufferWidth, height: gl.drawingBufferHeight }, isFlipped: true, box: [0, 0, view.width, view.height],
      textures: { u_patch: texture, u_picture: picture, u_mask: mask },
      floats: { u_side: PATCH_SIDE, u_time: time / 1000, u_power: power * strength, u_calm: isCalm ? 1 : 0 },
      vectors: { u_corner: [left, top], u_frame: [view.width, view.height], u_axis: [...hilt, ...tip], u_edge: look.edge, u_shine: look.shine },
    });
  };

  return {
    draw: (draw) => {
      const { now: { sparks, look, power }, world, time, strength, view } = draw;
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
      shine(draw);
      points.draw({ sparks, look, world, time, view, power: strength * (SPARK_POWER.least + SPARK_POWER.share * power) });
      gl.disable(gl.BLEND);
    },
    dispose: () => { pass.dispose(); points.dispose(); gl.deleteTexture(texture); },
  };
};

export { createBladePass };
export type { BladePass };
