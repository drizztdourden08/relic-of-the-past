/* @layer bridge-wasm @kind config */
const litCoverFrag = `#version 300 es
precision highp float;
uniform sampler2D u_lit, u_plain, u_shares;
uniform vec2 u_moved, u_link;
uniform float u_level, u_litLevel, u_bright, u_hasOld;
in vec2 v_at;
out vec4 o_color;
const float SOFT = 14.0;
vec4 sharesAt(vec2 at) { return floor(texelFetch(u_shares, clamp(ivec2(at), ivec2(0), textureSize(u_shares, 0) - 1), 0) * 255.0 + 0.5); }
float seenAt(vec2 at) {
  float seen = sharesAt(at).g / 255.0;
  for (float far = 1.0; far < SOFT && seen > 0.0; far += 1.5) {
    float most = far / SOFT;
    float near = min(min(sharesAt(at + vec2(far, 0.0)).g, sharesAt(at - vec2(far, 0.0)).g), min(sharesAt(at + vec2(0.0, far)).g, sharesAt(at - vec2(0.0, far)).g)) / 255.0;
    seen = min(seen, max(near, most));
  }
  return smoothstep(0.0, 1.0, seen);
}
float keptAt(vec2 was, vec2 size) {
  if (any(lessThan(was, vec2(0.0))) || any(greaterThanEqual(was, size)) || sharesAt(was).b > 254.5) return 0.0;
  vec2 far = abs(was - u_link) / vec2(11.0, 15.0);
  return smoothstep(0.85, 1.0, max(far.x, far.y));
}
vec3 oldAt(vec2 step) {
  vec2 size = vec2(textureSize(u_plain, 0)), at = v_at + step, was = at + u_moved, scale = vec2(textureSize(u_lit, 0)) / size;
  vec3 plain = texelFetch(u_plain, clamp(ivec2(at), ivec2(0), ivec2(size) - 1), 0).bgr;
  vec3 lit = textureLod(u_lit, was / size, u_litLevel).rgb, bare = textureLod(u_plain, at / size, u_level).bgr;
  vec3 color = min(plain * clamp(lit / max(bare, vec3(0.02)), 0.0, 3.0), vec3(1.0));
  ivec2 kept = clamp(ivec2(floor(v_at * scale) + round((step + u_moved) * scale)), ivec2(0), textureSize(u_lit, 0) - 1);
  return mix(color, texelFetch(u_lit, kept, 0).rgb, keptAt(was, size));
}
vec4 linkAt(vec4 shares) {
  vec2 size = vec2(textureSize(u_plain, 0)), was = v_at + u_moved;
  if (u_hasOld < 0.5 || shares.r > 0.5 || abs(shares.g - 254.0) > 0.5 || sharesAt(was).b > 254.5 || any(lessThan(was, vec2(0.0))) || any(greaterThanEqual(was, size))) return vec4(0.0);
  float stays = (1.0 - keptAt(was, size)) * smoothstep(0.55, 0.95, u_bright);
  return vec4(textureLod(u_lit, was / size, 0.0).rgb * stays, stays);
}
void main() {
  vec4 shares = sharesAt(v_at);
  float old = u_hasOld * shares.r / 255.0, seen = shares.b > 254.5 ? 1.0 : seenAt(v_at);
  vec3 color = old > 0.0 ? oldAt(shares.ba - 128.0) * u_bright * old : vec3(0.0);
  vec4 link = shares.b > 254.5 ? vec4(0.0) : linkAt(shares);
  o_color = vec4(color, 1.0 - seen * (1.0 - old)) * (1.0 - link.a) + link;
}`;

export { litCoverFrag };
