/* @layer bridge-wasm @kind logic */
const SURFACE_MAIN = `
vec3 artAt(vec2 frame) {
  vec2 texels = vec2(textureSize(u_picture, 0));
  vec2 at = frame * texels / u_frame - 0.5;
  float share = max(1.0, u_zoom * u_frame.x / texels.x);
  vec2 between = clamp((fract(at) - 0.5) * share + 0.5, 0.0, 1.0);
  return texture(u_picture, (floor(at) + 0.5 + between) / texels).rgb;
}

vec4 reliefAt(vec2 area) {
  float open = texture(u_open, area / u_size).r;
  vec2 at = area + u_home - u_flow * u_time;
  float high = swell(at, open);
  vec2 slope = vec2(swell(at + vec2(2.0, 0.0), open), swell(at + vec2(0.0, 2.0), open)) - high;
  return vec4(clamp(0.5 - slope * 1.6, 0.0, 1.0), 0.55, 1.0);
}

vec3 colorOf(uint entry) { return texelFetch(u_palette, ivec2(int(entry), 0), 0).rgb * u_bright; }

uint waterAt(ivec2 cell, vec3 plain) {
  uvec2 entry = texelFetch(u_entries, cell, 0).rg;
  uint layer = texelFetch(u_mask, cell, 0).r;
  if (layer < 1u || layer > (u_room > 0.5 ? 3u : 2u)) return 0u;
  if (u_veil < 0.5 || layer == 3u) return entry.r;
  bool isMixed = distance(plain, colorOf(entry.r)) > 0.03;
  return isMixed ? entry.g : 0u;
}

float shareOf(ivec2 cell, vec3 plain) {
  uint layer = texelFetch(u_mask, cell, 0).r, entry = texelFetch(u_entries, cell, 0).r;
  if (layer == 3u) return 1.0;
  if (u_veil > 0.0) return u_mixed;
  return distance(plain, colorOf(entry)) > 0.03 ? u_mixed : 1.0;
}

void leave() {
  if (u_isFirst < 0.5) discard;
  o_color = vec4(artAt(v_at), 1.0);
}

void main() {
  ivec2 cell = ivec2(clamp(v_at, vec2(0.0), u_frame - 1.0));
  vec3 plain = texture(u_picture, (vec2(cell) + 0.5) / u_frame).rgb;
  uint entry = waterAt(cell, plain);
  uint kind = entry == 0u ? 0u : texelFetch(u_kinds, ivec2(int(entry), 0), 0).r;
  vec2 area = v_at + u_view;
  if (u_room * u_veil > 0.0) area = mod(area, u_size);
  bool isInside = all(greaterThanEqual(area, vec2(0.0))) && all(lessThan(area, u_size));
  if (kind == 0u || !isInside) { leave(); return; }
  if (u_room > 0.5 && texelFetch(u_field, ivec2(area), 0).r == 0.0) { leave(); return; }
  area = (floor((area + u_home) * GRAIN) + 0.5) / GRAIN - u_home;
  vec4 field = texture(u_field, area / u_size);
  float fall = smoothstep(0.35, 0.65, field.a);
  if (IS_RELIEF) { o_color = mix(reliefAt(area), vec4(0.5, 0.5, 0.15, 1.0), fall); return; }
  vec3 color = fall < 0.5 ? openWater(area, v_at, field) : fallingWater(area);
  color = spray(color, area, fall);
  vec3 shown = plain + (color * u_bright - colorOf(entry)) * shareOf(cell, plain);
  o_color = vec4(mix(plain, clamp(shown, 0.0, 1.0), u_strength), 1.0);
}
`;

export { SURFACE_MAIN };
