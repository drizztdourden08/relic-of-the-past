/* @layer bridge-wasm @kind data */
const SHADE_HEIGHT_FRAG = `#version 300 es
precision highp float;
in vec2 v_at;
out vec4 o_height;
uniform highp sampler2D u_plan;
uniform vec2 u_size;
float topAt(vec2 at) {
  vec4 there = texture(u_plan, at / u_size);
  return there.b - there.g > 1.0 ? max(there.r, there.b) : there.r;
}

uniform vec3 u_sun;
void main() {
  float highest = 0.0;
  float reach = 2.0;
  for (int i = 0; i < 48; i += 1) {
    vec2 at = v_at + u_sun.xy * reach;
    if (any(lessThan(at, vec2(0.0))) || any(greaterThan(at, u_size))) break;
    highest = max(highest, topAt(at) + 64.0 - reach * u_sun.z);
    reach += max(1.0, reach * 0.06);
  }
  float here = texture(u_plan, v_at / u_size).r + 64.0;
  o_height = vec4(highest / 255.0, here / 255.0, 0.0, 1.0);
}
`;

export { SHADE_HEIGHT_FRAG };
