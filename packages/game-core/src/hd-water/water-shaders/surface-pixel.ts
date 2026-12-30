/* @layer bridge-wasm @kind data */
const SURFACE_PIXEL = `
float shoreOf(vec4 field) { return (field.r - 0.5) * 48.0; }

float rippleAt(vec2 at) {
  vec2 waves = texture(u_ripples, at / (RIPPLE_CELL * RIPPLE_CELLS)).rb;
  return waves.x + waves.y;
}

vec3 pushAt(vec2 at) {
  if (u_hasRipples < 0.5) return vec3(0.0);
  float here = rippleAt(at);
  return vec3(here, rippleAt(at + vec2(2.0, 0.0)) - here, rippleAt(at + vec2(0.0, 2.0)) - here);
}

vec3 colorOf(uint entry) { return texelFetch(u_palette, ivec2(int(entry), 0), 0).rgb * u_bright; }

uint waterAt(ivec2 cell, uint layer, vec3 plain) {
  uvec2 entry = texelFetch(u_entries, cell, 0).rg;
  if (layer == 0u) return u_veil > 0.5 ? entry.g : 0u;
  if (layer > (u_room > 0.5 ? 3u : 2u)) return 0u;
  if (u_veil < 0.5 || layer == 3u) return entry.r;
  bool isMixed = distance(plain, colorOf(entry.r)) > 0.03;
  return isMixed ? entry.g : 0u;
}

uint kindOf(uint entry, float wet) {
  if (entry == 0u) return 0u;
  uint found = texelFetch(u_kinds, ivec2(int(entry), 0), 0).r;
  bool isSure = found < 8u && u_room < 0.5 && wet > 0.01;
  return isSure || wet > 0.5 ? found & 7u : 0u;
}

float shareOf(uint layer, uint entry, vec3 plain) {
  if (layer == 3u || layer == 0u) return 1.0;
  if (u_veil > 0.0) return u_mixed;
  return distance(plain, colorOf(entry)) > 0.03 ? u_mixed : 1.0;
}

float dimmedBy(uint entry, vec3 plain) {
  const vec3 weights = vec3(0.3, 0.55, 0.15);
  return u_bright * clamp(dot(plain, weights) / max(dot(colorOf(entry), weights), 0.01), 0.0, 1.0);
}

float edgeShare(vec2 frame) {
  vec2 low = mix(vec2(EDGE_PX), frame - u_drawn.xy, vec2(greaterThan(u_drawn.xy, vec2(0.0))));
  vec2 high = mix(vec2(EDGE_PX), u_drawn.zw - frame, vec2(lessThan(u_drawn.zw, u_frame)));
  return smoothstep(0.0, EDGE_PX, min(min(low.x, low.y), min(high.x, high.y)));
}

float sunkAt(vec2 frame, uint number) {
  if (number == 0u) return -1.0;
  for (int at = 0; at < 16; at += 1) {
    vec4 body = u_bodies[at];
    if (body.z <= 0.0) break;
    if (uint(body.w) != number || u_outlines[at].w <= 0.0) continue;
    float line = body.y + round((noise(vec2(frame.x / 5.0, u_time * 1.6)) - 0.5) * 2.4 * GRAIN) / GRAIN;
    return frame.y - line;
  }
  return -1.0;
}

uint stampAt(ivec2 cell) { return texelFetch(u_stamps, cell, 0).r; }

vec3 stampTone(uint stamp) {
  uint kind = stamp & 7u;
  if (kind == 1u) return mix(tone(1), tone(2), 0.4);
  if (kind == 2u) return mix(tone(4), tone(3), 0.45);
  return kind == 3u ? mix(tone(3), vec3(1.0), 0.18) : mix(tone(3), vec3(1.0), 0.72);
}
`;

export { SURFACE_PIXEL };
