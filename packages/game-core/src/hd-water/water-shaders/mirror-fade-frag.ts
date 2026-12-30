/* @layer bridge-wasm @kind data */
const MIRROR_FADE_FRAG = `#version 300 es
precision highp float;
in vec2 v_at;
out vec4 o_color;
uniform sampler2D u_from;
uniform sampler2D u_classes;
const int SIDE = 9;
void main() {
  ivec2 at = ivec2(v_at), last = textureSize(u_from, 0) - 1;
  vec2 seen = vec2(0.0), water = vec2(0.0);
  for (int side = -SIDE; side <= SIDE; side += 1) {
    ivec2 there = clamp(at + ivec2(side, 0), ivec2(0), last);
    if (texelFetch(u_classes, there, 0).r < 0.9) continue;
    vec2 where = vec2(side <= 0 ? 1.0 : 0.0, side >= 0 ? 1.0 : 0.0);
    water += where;
    seen += texelFetch(u_from, there, 0).r > 0.0 ? where : vec2(0.0);
  }
  vec2 share = seen / max(water, 1.0);
  float isWide = smoothstep(0.55, 0.85, max(share.x, share.y));
  o_color = vec4(texelFetch(u_from, at, 0).rgb, mix(1.0, smoothstep(0.1, 0.95, min(share.x, share.y)), isWide));
}
`;

export { MIRROR_FADE_FRAG };
