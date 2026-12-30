/* @layer bridge-wasm @kind data */
const GLOW_FRAG = `#version 300 es
precision highp float;
precision highp usampler2D;
in vec2 v_at;
out vec4 o_color;
uniform sampler2D u_picture;
uniform usampler2D u_mask;
uniform vec4 u_spot[16];
uniform vec4 u_tone[16];
uniform vec4 u_look[16];
uniform vec2 u_frame;
uniform vec4 u_drawn;
uniform float u_time;
uniform float u_strength;
uniform float u_goesOn;
uniform int u_count;

float noise(vec2 at) {
  vec2 cell = floor(at), part = fract(at);
  part = part * part * (3.0 - 2.0 * part);
  vec4 grid = fract(sin(vec4(0.0, 1.0, 57.0, 58.0) + dot(cell, vec2(1.0, 57.0))) * 43758.5453);
  return mix(mix(grid.x, grid.y, part.x), mix(grid.z, grid.w, part.x), part.y);
}

uvec2 maskAt(vec2 at) { return texelFetch(u_mask, ivec2(clamp(at, vec2(0.0), u_frame - 1.0)), 0).rg; }

float bright(vec3 art, vec3 tone) {
  float level = max(art.r, max(art.g, art.b));
  float kin = dot(normalize(art + 0.02), normalize(tone + 0.02));
  return level * max(smoothstep(0.82, 0.97, kin), smoothstep(0.86, 1.0, min(art.r, min(art.g, art.b))) * 0.8);
}

float shimmer(vec2 way, float seed) {
  float band = fract((way.x + way.y * 0.6) / 26.0 - u_time * 0.32 + seed);
  return 0.9 + 0.1 * sin(u_time * 2.1 + seed * 6.3) + 0.75 * smoothstep(0.42, 0.5, band) * (1.0 - smoothstep(0.5, 0.58, band));
}

float effectOf(int effect, vec2 way, float seed) {
  if (effect == 1) return shimmer(way, seed);
  if (effect == 2) return 0.72 + 0.56 * noise(vec2(way.x * 0.45, way.y * 0.45 + u_time * 7.0) + seed * 31.0);
  if (effect == 3) return 0.8 + 0.5 * pow(noise(way * 0.8 + vec2(u_time * 0.9, seed * 17.0)), 2.0);
  if (effect == 4) return 0.62 + 0.76 * step(0.52, noise(vec2(floor(u_time * 9.0) * 3.7 + seed * 11.0, dot(way, vec2(0.21, 0.33)))));
  return 0.94 + 0.06 * sin(u_time * 1.9 + seed * 6.3);
}

void main() {
  uvec2 mask = maskAt(v_at);
  bool isPast = mask.r == 5u || any(lessThan(v_at, u_drawn.xy)) || any(greaterThanEqual(v_at, u_drawn.zw));
  if (isPast ? mask.r == 4u || u_goesOn < 0.5 : mask.r != 6u && mask.r != 1u && mask.r != 2u) discard;
  vec3 art = texture(u_picture, v_at / u_frame).rgb, sum = vec3(0.0);
  float seen = isPast ? 1.0 : smoothstep(0.02, 0.12, max(art.r, max(art.g, art.b)));
  for (int at = 0; at < u_count; at += 1) {
    vec4 spot = u_spot[at], tone = u_tone[at], look = u_look[at];
    vec2 way = v_at - spot.xy;
    float away = length(way) / spot.z;
    if (away >= 1.0) continue;
    bool isOwn = uint(look.x + 0.5) == mask.g && mask.r == 6u;
    float soft = pow(1.0 - away, 2.0), power = spot.w * effectOf(int(look.y + 0.5), way, look.z);
    float core = isOwn ? bright(art, tone.rgb) * (1.0 - smoothstep(0.55, 1.0, away)) : 0.0;
    sum += tone.rgb * power * (soft * (isOwn ? 0.52 : 0.34 * seen) + core * 0.45);
  }
  vec3 room = 1.0 - 0.55 * art;
  o_color = vec4(min(sum * room, vec3(0.75)) * u_strength, 0.0);
}
`;

export { GLOW_FRAG };
