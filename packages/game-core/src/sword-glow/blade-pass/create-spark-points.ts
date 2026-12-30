/* @layer bridge-wasm @kind logic */
import { createProgram } from '../../webgl/gl-helpers';
import type { BladeLook, Point, Spark } from '../sword-glow.type';
import { SPARK_FRAG, SPARK_VERT } from './spark-shaders';

interface SparkDraw {
  sparks: readonly Spark[];
  look: BladeLook;
  world: Point;
  time: number;
  power: number;
  view: { width: number; height: number };
}

const FLOATS = 4;
const STAR = 2;
const PASS_LABEL = 'sword sparks';

const listOf = ({ sparks, world, time }: SparkDraw): Float32Array => Float32Array.from(sparks.flatMap(({ x, y, across, down, born, lasts, isStar, isPale }) => {
  const passed = Math.max(0, time - born), seconds = passed / 1000;
  return [x + across * seconds - world[0], y + down * seconds - world[1], Math.min(1, passed / lasts), (isStar ? STAR : 0) + (isPale ? 1 : 0)];
}));

const createSparkPoints = (gl: WebGL2RenderingContext): { draw: (draw: SparkDraw) => void; dispose: () => void } | null => {
  const program = createProgram(gl, SPARK_VERT, SPARK_FRAG, PASS_LABEL), buffer = gl.createBuffer();
  if (!program || !buffer) return null;
  const at = (name: string): WebGLUniformLocation | null => gl.getUniformLocation(program, name);
  const places = { spark: gl.getAttribLocation(program, 'a_spark'), frame: at('u_frame'), pixel: at('u_pixel'), edge: at('u_edge'), shine: at('u_shine'), power: at('u_power') };
  return {
    draw: (draw) => {
      const { sparks, look, power, view } = draw;
      if (sparks.length === 0) return;
      gl.useProgram(program);
      gl.uniform2f(places.frame, view.width, view.height);
      gl.uniform1f(places.pixel, gl.drawingBufferWidth / view.width);
      gl.uniform3fv(places.edge, look.edge);
      gl.uniform3fv(places.shine, look.shine);
      gl.uniform1f(places.power, power);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, listOf(draw), gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(places.spark);
      gl.vertexAttribPointer(places.spark, FLOATS, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.POINTS, 0, sparks.length);
      gl.disableVertexAttribArray(places.spark);
    },
    dispose: () => { gl.deleteProgram(program); gl.deleteBuffer(buffer); },
  };
};

export { createSparkPoints };
