/* @layer bridge-wasm @kind data */
const SURFACE_MAIN = `
vec3 artAt(vec2 frame) {
  vec2 texels = vec2(textureSize(u_picture, 0));
  vec2 at = frame * texels / u_frame - 0.5;
  float share = max(1.0, u_zoom * u_frame.x / texels.x);
  vec2 between = clamp((fract(at) - 0.5) * share + 0.5, 0.0, 1.0);
  return texture(u_picture, (floor(at) + 0.5 + between) / texels).rgb;
}

vec4 reliefAt(vec2 area) {
  Swell wave = swellOf(area + u_home - u_flow * u_time, texture(u_open, area / u_size).r);
  return vec4(clamp(0.5 - wave.slope * 1.6, 0.0, 1.0), 0.55, 1.0);
}

void leave() {
  if (u_isFirst < 0.5) discard;
  o_color = vec4(artAt(v_at), 1.0);
}

void soak(vec2 area, uint layer) {
  float away = -shoreOf(texture(u_field, area / u_size));
  float reach = 2.2 + 0.9 * sin(u_time * 0.9 + noise((area + u_home) / 26.0) * 9.0);
  if (IS_RELIEF || layer != 1u || u_veil > 0.5 || away <= 0.0 || away > reach) { leave(); return; }
  o_color = vec4(artAt(v_at) * mix(vec3(0.70, 0.78, 0.86), vec3(1.0), inSteps(away / reach, 0.0)), 1.0);
}

void main() {
  ivec2 cell = ivec2(clamp(v_at, vec2(0.0), u_frame - 1.0));
  vec3 plain = texture(u_picture, (vec2(cell) + 0.5) / u_frame).rgb;
  uvec2 mask = texelFetch(u_mask, cell, 0).rg;
  vec2 area = v_at + u_view;
  if (u_room * u_veil > 0.0) area = mod(area, u_size);
  if (any(lessThan(area, vec2(0.0))) || any(greaterThanEqual(area, u_size))) { leave(); return; }
  bool isWet = texelFetch(u_field, ivec2(area), 0).r > 0.5;
  uint stamp = isWet ? stampAt(cell) : 0u, entry = waterAt(cell, mask.r, plain), kind = kindOf(entry, isWet);
  float sunk = isWet && mask.r == 6u ? sunkAt(v_at, mask.g) : -1.0;
  bool isStripped = mask.r == 6u && (stamp >= 16u || sunk >= 0.0), isStamped = (stamp & 7u) > 0u;
  bool isOver = isStamped && (kind > 0u || isStripped || (mask.r == 6u && (stamp & 8u) > 0u));
  if (kind == 0u && !isStripped && !isOver) {
    if (mask.r == 1u || mask.r == 2u) soak(area, mask.r);
    else leave();
    return;
  }
  area = (floor((area + u_home) * GRAIN) + 0.5) / GRAIN - u_home;
  g_push = pushAt(area + u_home);
  vec4 field = texture(u_field, area / u_size);
  float fall = smoothstep(0.35, 0.65, field.a);
  if (IS_RELIEF) { o_color = mix(reliefAt(area), vec4(0.5, 0.5, 0.15, 1.0), fall); return; }
  vec3 color = fall < 0.5 ? edged(funnels(mirrored(openWater(area, v_at, field), area, v_at, field), v_at), area, field) : fallingWater(area);
  color = spray(color, area, fall);
  if (sunk >= 0.0 && stamp < 16u) color = throughWater(color, v_at, mask.g, sunk);
  if (isOver) color = stampTone(stamp);
  if (kind == 0u) { o_color = vec4(color * u_bright, 1.0); return; }
  vec3 shown = plain + (color * u_bright - colorOf(entry)) * shareOf(mask.r, entry, plain);
  o_color = vec4(mix(plain, clamp(shown, 0.0, 1.0), u_strength), 1.0);
}
`;

export { SURFACE_MAIN };
