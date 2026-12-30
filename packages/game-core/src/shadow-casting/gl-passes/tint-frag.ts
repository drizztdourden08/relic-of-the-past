/* @layer bridge-wasm @kind data */
const TINT_FRAG = `#version 300 es
precision highp float;
in vec2 v_at;
out vec4 o_tint;
uniform highp sampler2D u_plan;
uniform sampler2D u_tint;
uniform vec2 u_size;
uniform vec3 u_sun;
float topAt(vec2 at) {
  vec4 there = texture(u_plan, at / u_size);
  return there.b - there.g > 1.0 ? max(there.r, there.b) : there.r;
}

void main() {
  float here = texture(u_plan, v_at / u_size).r;
  float highest = 1.0;
  float reach = 1.5;
  vec2 blocker = vec2(-1.0);
  for (int i = 0; i < 40; i += 1) {
    vec2 at = v_at + u_sun.xy * reach;
    if (any(lessThan(at, vec2(0.0))) || any(greaterThan(at, u_size))) break;
    float over = topAt(at) - here - reach * u_sun.z;
    if (over > highest) { highest = over; blocker = at; }
    reach += max(1.0, reach * 0.07);
  }
  o_tint = blocker.x < 0.0 ? vec4(0.0) : vec4(texture(u_tint, blocker / u_size).rgb, 1.0);
}
`;

export { TINT_FRAG };
