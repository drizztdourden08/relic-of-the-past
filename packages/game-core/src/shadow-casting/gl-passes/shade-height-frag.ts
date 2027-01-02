/* @layer bridge-wasm @kind data */
const SHADE_HEIGHT_FRAG = `#version 300 es
precision highp float;
in vec2 v_at;
out vec4 o_height;
uniform highp sampler2D u_plan;
uniform vec2 u_size;
uniform vec3 u_sun;
void main() {
  float here = texture(u_plan, v_at / u_size).r;
  // Bias receiver-relative heights so they also fit RGBA8 targets.
  float solidTop = 0.0, leafTop = 0.0, leafBottom = 255.0;
  float reach = 2.0;
  for (int i = 0; i < 48; i += 1) {
    vec2 at = v_at + u_sun.xy * reach;
    if (any(lessThan(at, vec2(0.0))) || any(greaterThanEqual(at, u_size))) break;
    vec4 plan = texture(u_plan, at / u_size);
    float offset = 64.0 - here - reach * u_sun.z;
    solidTop = max(solidTop, plan.r + offset);
    if (plan.b - plan.g > 1.0) {
      if (plan.a > 0.5) {
        leafBottom = min(leafBottom, plan.g + offset);
        leafTop = max(leafTop, plan.b + offset);
      } else {
        solidTop = max(solidTop, plan.b + offset);
      }
    }
    reach += max(1.0, reach * 0.06);
  }
  o_height = vec4(solidTop, leafBottom, leafTop, 255.0) / 255.0;
}
`;

export { SHADE_HEIGHT_FRAG };
