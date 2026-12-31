/* @layer bridge-wasm @kind logic */
import { createPass } from './create-pass';
import { floatLayer } from './float-layer';
import { FIELD_STEP_MS, MOST_FIELD_STEPS } from './gl-passes.constants';
import type { FieldParts, FieldSize, RunningField } from './running-field.type';

const openParts = (gl: WebGL2RenderingContext, quad: WebGLBuffer, frag: string, { cols, rows }: FieldSize): FieldParts | null => {
  if (!gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) return null;
  const pass = createPass(gl, quad, frag), first = floatLayer(gl, cols, rows), second = floatLayer(gl, cols, rows);
  return pass && first && second ? { pass, first, second } : null;
};

const createRunningField = (gl: WebGL2RenderingContext, quad: WebGLBuffer, frag: string, size: FieldSize): RunningField | null => {
  const parts = openParts(gl, quad, frag, size);
  if (!parts) return null;
  const { pass, first, second } = parts, { cols, rows, cellPx, margin } = size;
  const now = { front: first, back: second, time: 0, window: [0, 0] };
  return {
    step: ({ left, top, time }, inputsOf) => {
      const passed = time - now.time, steps = Math.min(MOST_FIELD_STEPS, Math.max(0, Math.round(passed / FIELD_STEP_MS)));
      for (let at = 0; at < steps; at += 1) {
        const window = [Math.floor(left / cellPx) - margin, Math.floor(top / cellPx) - margin];
        pass.run({ target: now.back, box: [0, 0, cols, rows], ...inputsOf({ at, steps, passed, from: now.front.texture, window, before: now.window }) });
        Object.assign(now, { front: now.back, back: now.front, window });
      }
      if (steps > 0 || time < now.time) now.time = time;
      return now.front.texture;
    },
    dispose: () => {
      pass.dispose();
      for (const { framebuffer, texture } of [first, second]) {
        gl.deleteFramebuffer(framebuffer);
        gl.deleteTexture(texture);
      }
    },
  };
};

export { createRunningField };
