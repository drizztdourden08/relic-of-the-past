/* @layer bridge-wasm @kind config */
const litCoverFrag = `#version 300 es
precision highp float;
uniform sampler2D u_lit, u_plain, u_shares;
uniform vec2 u_moved, u_link;
uniform float u_level, u_litLevel;
in vec2 v_at;
out vec4 o_color;
vec4 sharesAt(vec2 at) { return floor(texelFetch(u_shares, clamp(ivec2(at), ivec2(0), textureSize(u_shares, 0) - 1), 0) * 255.0 + 0.5); }
float keptAt(vec2 was, vec2 size) {
  if (any(lessThan(was, vec2(0.0))) || any(greaterThanEqual(was, size)) || sharesAt(was).g > 254.5) return 0.0;
  vec2 far = abs(was - u_link) / vec2(11.0, 15.0);
  return smoothstep(0.85, 1.0, max(far.x, far.y));
}
void main() {
  vec4 shares = sharesAt(v_at);
  o_color = vec4(0.0);
  if (shares.r < 0.5) return;
  vec2 size = vec2(textureSize(u_plain, 0)), at = v_at + shares.ba - 128.0, was = at + u_moved, scale = vec2(textureSize(u_lit, 0)) / size;
  vec3 plain = texelFetch(u_plain, clamp(ivec2(at), ivec2(0), ivec2(size) - 1), 0).bgr;
  vec3 lit = textureLod(u_lit, was / size, u_litLevel).rgb, bare = textureLod(u_plain, at / size, u_level).bgr;
  vec3 color = min(plain * clamp(lit / max(bare, vec3(0.02)), 0.0, 3.0), vec3(1.0));
  ivec2 kept = clamp(ivec2(floor(v_at * scale) + round((shares.ba - 128.0 + u_moved) * scale)), ivec2(0), textureSize(u_lit, 0) - 1);
  color = mix(color, texelFetch(u_lit, kept, 0).rgb, keptAt(was, size));
  float old = shares.r / 255.0;
  o_color = vec4(color * min(shares.g / 254.0, 1.0) * old, old);
}`;

export { litCoverFrag };
