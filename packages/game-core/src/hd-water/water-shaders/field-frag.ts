/* @layer bridge-wasm @kind logic */
const FIELD_FRAG = `#version 300 es
precision highp float;
in vec2 v_at;
out vec4 o_color;
uniform sampler2D u_classes;
uniform sampler2D u_distance;
uniform sampler2D u_spread;
void main() {
  ivec2 at = ivec2(v_at), last = textureSize(u_classes, 0) - 1;
  vec4 wide = texelFetch(u_spread, at, 0);
  float fall = 0.0, water = 0.0;
  for (int y = -1; y <= 1; y += 1) {
    for (int x = -1; x <= 1; x += 1) {
      vec4 there = texelFetch(u_classes, clamp(at + ivec2(x, y), ivec2(0), last), 0);
      if (there.r > 0.9) { fall += there.a; water += 1.0; }
    }
  }
  float share = max(wide.r, 0.004);
  vec2 away = texelFetch(u_distance, at, 0).rg;
  o_color = vec4(0.5 + 0.5 * (away.r - away.g), wide.g / share, wide.b / share, fall / max(water, 1.0));
}
`;

export { FIELD_FRAG };
