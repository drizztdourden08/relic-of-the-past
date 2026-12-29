/* @layer bridge-wasm @kind logic */
import { createWaterMotion } from './create-water-motion';
import { waterProgram } from './water-program';
import { TICKS_PER_SECOND } from './world-map-water.constants';
import type { WaterEffectInput, WaterPicture, WaterTones } from './world-map-water.type';

interface WaterLayer {
  draw: (input: WaterEffectInput, strength: number) => void;
  dispose: () => void;
}

const levelTexture = (gl: WebGL2RenderingContext, size: number): WebGLTexture => {
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texStorage2D(gl.TEXTURE_2D, 1, gl.R8, size, size);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  return texture;
};

const share = (tone: WaterTones['deep']): [number, number, number] => [tone[0] / 255, tone[1] / 255, tone[2] / 255];

const createWaterLayer = (gl: WebGL2RenderingContext, picture: WaterPicture): WaterLayer | null => {
  const motion = createWaterMotion(picture);
  const program = motion && waterProgram(gl);
  if (!motion || !program) return null;
  const { size, tones } = motion;
  const texture = levelTexture(gl, size);
  const shown = { tick: -1 };

  const fillLevels = (tick: number): void => {
    gl.bindTexture(gl.TEXTURE_2D, texture);
    if (shown.tick === tick) return;
    shown.tick = tick;
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, size, size, gl.RED, gl.UNSIGNED_BYTE, motion.levelsAt(tick));
  };

  return {
    draw: ({ frame: { sight, time }, width, height }, strength) => {
      const at = (name: string): WebGLUniformLocation | null => gl.getUniformLocation(program, name);
      gl.useProgram(program);
      gl.activeTexture(gl.TEXTURE0);
      fillLevels(Math.floor(time * TICKS_PER_SECOND));
      gl.uniform1i(at('uLevels'), 0);
      gl.uniform2f(at('uView'), width, height);
      gl.uniform2f(at('uMiddle'), sight.x, sight.y);
      gl.uniform1f(at('uTall'), sight.tall);
      gl.uniform1f(at('uStrength'), strength);
      gl.uniform3fv(at('uDeep'), share(tones.deep));
      gl.uniform3fv(at('uLight'), share(tones.light));
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.disable(gl.BLEND);
    },
    dispose: () => {
      gl.deleteTexture(texture);
      gl.deleteProgram(program);
    },
  };
};

export { createWaterLayer };
export type { WaterLayer };
