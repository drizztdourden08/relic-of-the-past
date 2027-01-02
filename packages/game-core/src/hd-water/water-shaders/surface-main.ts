/* @layer bridge-wasm @kind data */
const SURFACE_MAIN = `
vec3 artAt(vec2 frame) {
  vec2 texels = vec2(textureSize(u_picture, 0));
  vec2 at = frame * texels / u_frame - 0.5;
  float share = max(1.0, u_zoom * u_frame.x / texels.x);
  vec2 between = clamp((fract(at) - 0.5) * share + 0.5, 0.0, 1.0);
  return texture(u_picture, (floor(at) + 0.5 + between) / texels).rgb;
}

float sparkle(vec2 at, float share) {
  return step(1.0 - share, noise(vec2(at.x / 3.6, at.y / 1.5 - u_time * 1.1)) * 0.8 + noise(at / 1.6 + u_time * 1.7) * 0.2);
}

float glitterAt(vec2 at, vec2 frame) {
  float away = abs(frame.x + 5.0 * sin(at.y / 9.0 + u_time * 0.7) - u_moon.x) / (6.0 + frame.y * 0.06);
  float moon = u_moon.y * sparkle(at, 0.5 * max(0.0, 1.0 - away)) * smoothstep(8.0, 60.0, frame.y);
  for (int number = 0; number < 8; number += 1) {
    vec4 light = u_lights[number];
    if (light.z <= 0.0) break;
    vec2 way = frame - light.xy;
    if (way.y < 0.0 || way.y > 52.0) continue;
    float share = max(0.0, 1.0 - abs(way.x) / (3.0 + way.y * 0.16)) * (1.0 - way.y / 52.0);
    if (sparkle(at, 0.9 * share) > 0.5) return 0.5 + 0.5 * light.z;
  }
  return moon * 0.5;
}

float dimmed(float glow, float share) { return glow > 0.5 ? 0.5 + (glow - 0.5) * share : glow * share; }

vec4 reliefAt(vec2 area, float share) {
  Swell wave = swellOf(area + u_home - u_flow * u_time, texture(u_open, area / u_size).r);
  return vec4(clamp(0.5 - wave.slope * 0.45, 0.0, 1.0), MIRROR * share, dimmed(glitterAt(area + u_home, v_at), share));
}

vec3 groundUnder(vec2 area) {
  uint entry = uint(round(texelFetch(u_mirror, ivec2(area), 0).b * 255.0));
  return isSeasoned() ? seasoned(colorOf(entry) / max(u_bright, 0.1)) * u_bright : colorOf(entry);
}

void leave() {
  if (u_isFirst < 0.5) discard;
  o_color = vec4(artAt(v_at), 1.0);
}

void asGame(vec2 area, uint layer, uint stamp, uint kind) {
  bool isStripped = layer == 6u && stamp >= 16u;
  bool isOver = (stamp & 7u) > 0u && (kind > 0u || isStripped || (layer == 6u && (stamp & 8u) > 0u));
  if (u_veil > 0.5 || !(isStripped || isOver)) { leave(); return; }
  if (IS_RELIEF) { o_color = vec4(0.5, 0.5, 0.0, 0.0); return; }
  o_color = vec4(isOver ? stampTone(stamp) * u_bright : groundUnder(area), 1.0);
}

void soak(vec2 area, uint layer) {
  if (IS_RELIEF || u_still < 0.5 || layer != 1u || u_veil > 0.5) { leave(); return; }
  float away = -shoreOf(texture(u_field, area / u_size));
  if (away <= 0.0 || away > 3.1) { leave(); return; }
  float reach = 2.2 + 0.9 * sin(u_time * 0.9 + noise((area + u_home) / 26.0) * 9.0);
  if (away > reach) { leave(); return; }
  o_color = vec4(artAt(v_at) * mix(vec3(0.70, 0.78, 0.86), vec3(1.0), inSteps(away / reach, 0.0)), 1.0);
}

ivec2 floorCell(ivec2 cell, uint layer) {
  ivec2 there = clamp(cell + ivec2(round(g_wave.slope * 9.0)), ivec2(0), ivec2(u_frame) - 1);
  bool isAlike = texelFetch(u_mask, there, 0).r == layer && (texelFetch(u_entries, there, 0).g > 0u) == (texelFetch(u_entries, cell, 0).g > 0u);
  return isAlike ? there : cell;
}

uint mainEntry(ivec2 cell) { return texelFetch(u_entries, clamp(cell, ivec2(0), ivec2(u_frame) - 1), 0).r; }

vec3 floorUnder(ivec2 cell) {
  uint left = mainEntry(cell - ivec2(16, 0)), right = mainEntry(cell + ivec2(16, 0));
  if (left > 0u && left / 16u != 7u) return colorOf(left);
  return right > 0u && right / 16u != 7u ? colorOf(right) : tone(2) * u_bright;
}

bool wallAgain(vec2 area, uint layer) {
  if (IS_RELIEF || u_falling < 0.5 || u_room < 0.5 || layer > 3u) return false;
  vec4 runs = texelFetch(u_falls, min(ivec2(area), textureSize(u_falls, 0) - 1), 0) * 255.0;
  if (runs.r > 0.0 || runs.g <= 0.0) return false;
  o_color = vec4(rockAt(area, runs.g - 0.5, runs.a - 0.5) * u_bright, 1.0);
  return true;
}

const float OFF_BORDER = 0.01;

void main() {
  vec2 frame = v_at - OFF_BORDER;
  ivec2 cell = ivec2(clamp(frame, vec2(0.0), u_frame - 1.0));
  vec3 plain = texture(u_picture, (vec2(cell) + 0.5) / u_frame).rgb;
  uvec2 mask = texelFetch(u_mask, cell, 0).rg;
  vec2 area = frame + u_view;
  if (u_room * u_veil > 0.0) area = mod(area, u_size);
  if (any(lessThan(area, vec2(0.0))) || any(greaterThanEqual(area, u_size))) { leave(); return; }
  if (u_room > 0.5 && u_veil < 0.5 && u_strength > 0.0 && (mask.r == 1u || mask.r == 2u)) {
    float droplets = footDropsAt(frame);
    if (droplets > 0.0) {
      o_color = IS_RELIEF ? vec4(0.5, 0.5, 0.0, 0.0) : vec4(mix(plain, vec3(0.72, 0.86, 0.95) * u_bright, droplets * u_strength), 1.0);
      return;
    }
  }
  float wet = texelFetch(u_field, ivec2(area), 0).r;
  bool isWet = wet > 0.5;
  if (wet <= 0.01 && mask.r != 6u && textureSize(u_falls, 0).x == 1) { soak(area, mask.r); return; }
  uint found = stampAt(cell);
  if (!isWet && mask.r == 6u && found >= 16u && u_isFirst + u_veil < 1.5 && !IS_RELIEF) { o_color = vec4(groundUnder(area), 1.0); return; }
  uint stamp = isWet ? found : 0u, entry = waterAt(cell, mask.r, plain), kind = kindOf(entry, wet);
  vec4 runs = mask.r < 4u ? texelFetch(u_falls, min(ivec2(area), textureSize(u_falls, 0) - 1), 0) : vec4(0.0);
  bool isFalling = runs.r > 0.0;
  if ((isWet || isFalling) && (isFalling ? u_falling : u_still) < 0.5) { asGame(area, mask.r, stamp, kind); return; }
  Sheet sheet = Sheet(0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 99.0, vec3(0.0));
  if (isFalling) sheet = sheetAt(floor(area) + 0.5);
  if (isFalling && u_room < 0.5) sheet.inner = sheet.side - sheetEdge(sheet);
  bool isPool = !isFalling || isPooled(sheet, floor(area.x + u_home.x));
  float edge = u_goesOn > 0.5 ? 1.0 : edgeShare(v_at);
  if (isFalling && !isWet) {
    if (IS_RELIEF || mask.r == 0u || mask.r == 3u || isPool || sheet.inner < 0.0 || edge < 0.99) { leave(); return; }
    kind = 1u;
    sheet.rock = colorOf(entry) / max(u_bright, 0.01);
  }
  if ((isFalling || (isWet && runs.b > 0.66 && u_room > 0.5)) && kind == 0u && entry > 0u) kind = 1u;
  if (!isWet && entry > 0u && wallAgain(area, mask.r)) return;
  float sunk = isWet && mask.r == 6u ? sunkAt(v_at, mask.g) : -1.0;
  bool isStripped = mask.r == 6u && (stamp >= 16u || sunk >= 0.0), isStamped = (stamp & 7u) > 0u;
  bool isOver = isStamped && (kind > 0u || isStripped || (mask.r == 6u && (stamp & 8u) > 0u));
  if (kind == 0u && !isStripped && !isOver) {
    if (mask.r == 1u || mask.r == 2u) soak(area, mask.r);
    else leave();
    return;
  }
  if (kind > 0u && !isOver && mask.r < 3u && liesOnWater(entry, plain)) { leave(); return; }
  area = (floor((area + u_home) * GRAIN) + 0.5) / GRAIN - u_home;
  g_push = pushAt(area + u_home);
  vec4 field = texture(u_field, area / u_size);
  float fall = isPool ? 0.0 : 1.0;
  if (IS_RELIEF) {
    float share = pow(edge * (kind > 0u ? dimmedBy(entry, plain) : u_bright), 2.0);
    o_color = mix(reliefAt(area, share), vec4(0.5, 0.5, MIRROR * share, 0.0), fall);
    return;
  }
  vec3 color = fall < 0.5 ? edged(funnels(calmed(mirrored(openWater(area, v_at, field), area, v_at, field), area, v_at, field), v_at), area, field) : fallingWater(area, sheet);
  if (sunk >= 0.0 && stamp < 16u) color = throughWater(color, v_at, mask.g, sunk);
  if (isOver) color = stampTone(stamp);
  if (kind == 0u) { o_color = vec4(color * u_bright, 1.0); return; }
  if (u_veil > 0.5 && mask.r < 4u && isPool) {
    ivec2 there = floorCell(cell, mask.r);
    plain = texelFetch(u_picture, there * textureSize(u_picture, 0) / ivec2(u_frame), 0).rgb;
    entry = waterAt(there, mask.r, plain);
    uint below = mainEntry(there);
    bool isOldWater = texelFetch(u_open, clamp((ivec2(area) + there - cell) / 8, ivec2(0), textureSize(u_open, 0) - 1), 0).r < 0.5;
    if (isOldWater && below / 16u == 7u) plain += (floorUnder(there) - colorOf(below)) * (1.0 - u_mixed);
  }
  vec3 shown = plain + (color * u_bright - colorOf(entry)) * shareOf(mask.r, entry, plain);
  o_color = vec4(mix(plain, clamp(shown, 0.0, 1.0), u_strength * mix(1.0, edge, u_isScreen)), edge);
}
`;

export { SURFACE_MAIN };
