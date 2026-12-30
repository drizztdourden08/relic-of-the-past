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
  vec2 at = area + u_home;
  float high = swell(at, open);
  vec2 slope = vec2(swell(at + vec2(2.0, 0.0), open), swell(at + vec2(0.0, 2.0), open)) - high;
  return vec4(clamp(0.5 - slope * 1.6, 0.0, 1.0), 0.55, 1.0);
}

void leave() {
  if (u_isFirst < 0.5) discard;
  o_color = vec4(artAt(v_at), 1.0);
}

void main() {
  ivec2 cell = ivec2(clamp(v_at, vec2(0.0), u_frame - 1.0));
  uint layer = texelFetch(u_mask, cell, 0).r;
  uint kind = texelFetch(u_kinds, ivec2(int(texelFetch(u_entries, cell, 0).r), 0), 0).r;
  vec2 area = v_at + u_view;
  bool isInside = all(greaterThanEqual(area, vec2(0.0))) && all(lessThan(area, u_size));
  if (layer < 1u || layer > 2u || kind == 0u || !isInside) { leave(); return; }
  area = (floor((area + u_home) * GRAIN) + 0.5) / GRAIN - u_home;
  vec4 field = texture(u_field, area / u_size);
  float fall = smoothstep(0.35, 0.65, field.a);
  if (IS_RELIEF) { o_color = mix(reliefAt(area), vec4(0.5, 0.5, 0.15, 1.0), fall); return; }
  vec3 color = fall < 0.5 ? openWater(area, v_at, field) : fallingWater(area);
  color = spray(color, area, fall);
  vec3 plain = texture(u_picture, (vec2(cell) + 0.5) / u_frame).rgb;
  vec3 shown = color * u_bright + plain - tone(int(kind)) * u_bright;
  o_color = vec4(mix(plain, clamp(shown, 0.0, 1.0), u_strength), 1.0);
}
`;

export { SURFACE_MAIN };
