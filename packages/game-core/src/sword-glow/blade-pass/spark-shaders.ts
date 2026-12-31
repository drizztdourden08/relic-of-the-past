/* @layer bridge-wasm @kind data */
const SPARK_VERT = `#version 300 es
in vec4 a_spark;
uniform vec2 u_frame;
uniform float u_pixel;
out vec4 v_spark;

void main() {
  vec2 at = (floor(a_spark.xy * 2.0) + 0.5) / 2.0;
  gl_Position = vec4(at / u_frame * vec2(2.0, -2.0) + vec2(-1.0, 1.0), 0.0, 1.0);
  gl_PointSize = u_pixel * 5.0;
  v_spark = a_spark;
}
`;

const SPARK_FRAG = `#version 300 es
precision highp float;
in vec4 v_spark;
out vec4 o_color;
uniform vec3 u_edge;
uniform vec3 u_shine;
uniform float u_power;

void main() {
  vec2 at = abs(floor((gl_PointCoord - 0.5) * 10.0) + 0.5) / 2.0;
  float age = v_spark.z, look = v_spark.w;
  bool isStar = look >= 2.0, isPale = mod(look, 2.0) >= 1.0;
  float size = isStar ? 0.5 + 1.5 * sin(3.14159 * min(1.0, age * 1.25)) : mix(0.55, 0.2, age);
  float core = step(max(at.x, at.y), isStar ? 0.5 : size);
  float arms = isStar ? step(min(at.x, at.y), 0.3) * step(max(at.x, at.y), size) : 0.0;
  float hem = 0.16 * max(0.0, 1.0 - length(at) / 2.5);
  float fade = 1.0 - age * age;
  vec3 tone = mix(u_edge, isPale ? vec3(1.0) : u_shine, 0.75 * (1.0 - age));
  o_color = vec4((tone * max(core, arms * 0.8) + u_edge * hem) * fade * u_power, 0.0);
}
`;

export { SPARK_FRAG, SPARK_VERT };
