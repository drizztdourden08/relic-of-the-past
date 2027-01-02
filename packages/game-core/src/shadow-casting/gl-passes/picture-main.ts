/* @layer bridge-wasm @kind data */
import { AIR_CAST } from './air-cast.constants';
import { PAST_LAND } from './past-land';

const PICTURE_MAIN = `
const float CEILING = 0.9;
const float UNDER_FEET = 0.82;
const float WATER_CLEARS = 0.75;
vec3 g_light = vec3(1.0);
const vec2 PALE_TAPS[8] = vec2[8](
  vec2(1.0, 0.0), vec2(-1.0, 0.0), vec2(0.0, 1.0), vec2(0.0, -1.0), vec2(2.0), vec2(-2.0, 2.0), vec2(2.0, -2.0), vec2(-2.0)
);

vec3 artAt(vec2 frame) {
  vec2 texels = vec2(textureSize(u_picture, 0));
  vec2 at = (frame - u_from.xy) * texels / u_from.zw - 0.5;
  float share = max(1.0, u_zoom * u_from.z / texels.x);
  vec2 between = clamp((fract(at) - 0.5) * share + 0.5, 0.0, 1.0);
  return texture(u_picture, (floor(at) + 0.5 + between) / texels).rgb;
}

// The light and contact shadow change at native pixel boundaries. Keep the
// filtered picture on its own side where foliage meets the ground underneath.
vec3 groundArtAt(vec2 frame) {
  vec2 area = frame + u_view;
  ivec2 cell = ivec2(floor(area));
  int side = fract(area.y) < 0.5 ? -1 : 1;
  ivec2 next = cell + ivec2(0, side);
  vec2 density = vec2(textureSize(u_picture, 0)) / u_from.zw;
  float share = max(1.0, u_zoom / density.x);
  float toEdge = 0.5 - abs(fract(area.y) - 0.5);
  if (density.y >= 1.0 && toEdge < 0.5 / (density.y * share) && next.y >= 0 && next.y < int(u_size.y)) {
    bool leafy = texelFetch(u_marks, cell, 0).r > 0.5;
    if (leafy != (texelFetch(u_marks, next, 0).r > 0.5)) {
      float inset = 0.5 / density.y;
      frame.y = floor(area.y) - u_view.y + clamp(fract(area.y), inset, 1.0 - inset);
    }
  }
  return artAt(frame);
}

float paleAround(vec2 frame, float own) {
  float pale = own;
  vec2 cell = floor(frame) + 0.5;
  for (int at = 0; at < 8; at += 1) {
    float there = topOf(texture(u_picture, (cell + PALE_TAPS[at] - u_from.xy) / u_from.zw).rgb);
    float beside = there * there;
    pale = max(pale, abs(beside - own) < 0.34 ? beside : own);
  }
  return pale;
}

vec3 shine(vec3 art, Spot spot, vec2 area, vec2 frame) {
  float wrap = 0.42;
  float facing = clamp((dot(spot.normal, u_sun) + wrap) / (u_sun.z + wrap), 0.0, 1.16);
  facing = mix(facing, 1.0, 0.35 * spot.leaves);
  vec3 sun = spot.sky.rgb * spot.lit * facing * play(area, spot.leaves);
  vec3 light = u_shadeColor * spot.sky.a * mix(0.5, 1.0, spot.corner) * (0.88 + 0.12 * spot.normal.y + 0.06 * spot.normal.z);
  light += u_sunColor * (sun + 0.13 * max(0.0, spot.normal.y) + 0.22 * spot.passed);
  light += u_flash * (0.25 + 0.75 * max(0.0, dot(spot.normal, u_flashWay)) * spot.flashLit);
  vec3 lamps = spot.lamps * u_more.x * mix(0.94 + 0.06 * sin(u_time * 7.0) * noise(vec2(u_time * 3.0, 1.0)), 0.94, u_sway);
  light += lamps;
  g_light = light;
  vec3 paint = receive(gilded(art * art, u_sunColor * sun * (1.0 - u_dusk)), lamps, u_dusk * (1.0 - min(1.0, topOf(u_flash))));
  float ink = 1.0 - smoothstep(0.03, 0.06, topOf(art * art));
  light = mix(light, min(light, vec3(1.0) / u_grade.z), ink);
  float over = max(0.0, topOf(light) * u_grade.z / CEILING - 1.0);
  vec3 color = paint * light / (1.0 + over * paleAround(frame, topOf(paint)));
  color += vec3(1.0, 0.6, 0.24) * spot.glow * min(u_more.x, 2.0) * (0.3 + paint * 1.2);
  if (spot.water > 0.0) {
    vec2 cell = floor(area + u_home);
    float swell = noise(cell / vec2(26.0, 9.0) + vec2(u_time * 0.3, u_time * 0.42));
    float ripple = noise(cell / vec2(6.0, 1.6) + vec2(-u_time * 0.5, u_time * 0.8));
    float twinkle = hash(cell + floor(u_time * 5.0) * 7.0);
    color *= mix(1.0, 0.82 + 0.3 * swell + 0.12 * ripple, spot.water);
    color += spot.water * u_sunColor * u_more.y * smoothstep(0.7, 0.9, swell) * smoothstep(0.74, 0.94, ripple) * (0.1 + 0.7 * step(0.9, twinkle)) * smoothstep(0.6, 1.0, spot.lit) * spot.sky.rgb;
  }
  if (spot.mirror > 0.0) {
    float gleam = pow(max(0.0, dot(spot.normal, normalize(u_sun + vec3(0.0, 0.35, 1.0)))), 70.0);
    color += spot.mirror * (u_sunColor * spot.sky.rgb * spot.lit * gleam + spot.lamps * 0.12);
  }
  return color;
}

vec3 glitter(float share) {
  return share > 0.5 ? vec3(1.0, 0.62, 0.26) * (share * 2.0 - 1.0) * 0.9 : u_sunColor * share * 1.5;
}

vec3 graded(vec3 color, vec2 frame) {
  color *= u_grade.z;
  float brightest = topOf(color);
  if (brightest > CEILING) color *= (CEILING + (1.0 - CEILING) * (1.0 - exp((CEILING - brightest) / (1.0 - CEILING)))) / brightest;
  color = sqrt(max(color, 0.0));
  float grey = dot(color, vec3(0.3, 0.55, 0.15));
  color = mix(vec3(grey), color, u_grade.x);
  color = (color - 0.45) * u_grade.y + 0.45;
  vec2 off = frame / u_frame - 0.5;
  return color * (1.0 - u_grade.w * smoothstep(0.18, 0.72, dot(off, off) * 1.9));
}

float shafts(vec2 area, vec2 frame) {
  if (u_air.x <= 0.0) return 0.0;
  float across = dot(area + u_home - vec2(2048.0), u_rayWay) + 6.0 * sin(u_time * 0.09);
  float beam = noise(vec2(across / 34.0, u_time * 0.04)) * 0.7 + noise(vec2(across / 13.0 + 4.0, u_time * 0.07)) * 0.3;
  float fall = clamp(1.0 - dot(frame / u_frame, vec2(0.55, 0.85)), 0.0, 1.0);
  return smoothstep(0.42, 0.95, beam) * fall * fall * u_air.x;
}

${PAST_LAND}
bool isInCircle(vec2 frame) {
  if (u_isIris < 0.5) return true;
  vec3 near = artAt(frame);
  for (int side = -3; side <= 3; side += 6) near = max(near, max(artAt(frame + vec2(side, 0)), artAt(frame + vec2(0, side))));
  return topOf(near) > 0.02;
}

bool isPastCircle(vec2 frame) {
  vec2 away = (frame - u_circle.xy) / max(u_circle.zw, 1.0);
  return u_circle.z > 0.0 && dot(away, away) > 1.0;
}

const float OFF_BORDER = 0.01;

void main() {
  vec2 frame = v_at - OFF_BORDER;
  if (any(lessThan(frame, u_from.xy)) || any(greaterThan(frame, u_from.xy + u_from.zw))) { o_color = vec4(0.0); return; }
  uvec2 mask = texelFetch(u_mask, ivec2(clamp(frame, vec2(0.0), u_frame - 1.0)), 0).rg;
  vec3 art = artAt(frame);
  vec2 area = frame + u_view, wet = u_doors.x > 0.5 && (mask.r == 1u || mask.r == 2u || mask.r == 6u) ? frame : vec2(-1.0);
  bool isHud = mask.r == 4u, isAir = mask.r == 6u && mask.g == ${AIR_CAST};
  bool isGone = u_isGone > 0.5;
  vec2 low = isGone ? vec2(0.0) : max(vec2(0.0), u_drawn.xy + u_view), high = isGone ? u_size : min(u_size, u_drawn.zw + u_view);
  if (isHud) { o_color = vec4(IS_SMALL ? vec3(0.0) : art, IS_SMALL ? 0.0 : 1.0); return; }
  vec2 past = max(vec2(0.0), max(low - area, area - high));
  bool isOutside = max(past.x, past.y) > 0.0 && mask.r != 6u;
  bool isOthers = isOutside && !isGone && mask.r != 5u && all(greaterThanEqual(frame, u_drawn.xy)) && all(lessThan(frame, u_drawn.zw));
  bool isBeyond = isOutside && !isOthers;
  if (!isOutside && !isGone && mask.r != 6u) {
    vec2 inside = clamp(frame, low - u_view + 0.5, high - u_view - 0.5);
    art = mask.r <= 2u ? groundArtAt(inside) : artAt(inside);
  }
  float solid = u_gap > 0.0 ? (isBeyond ? gapShare(area, past) : 0.0) : 1.0;
  if (solid <= 0.0) discard;
  float edge = isBeyond ? max(past.x, past.y) : isGone || isOthers ? -1e3 : pastEdge(area, low, high);
  if (isGone && mask.r != 6u) {
    art = landAt(clamp(area, vec2(0.5), u_size - 0.5));
    mask = uvec2(1u, 0u);
    wet = vec2(-1.0);
  } else if (isBeyond) {
    if (u_air.w < 0.5 || isPastCircle(v_at)) { o_color = vec4(vec3(0.0), 1.0); return; }
    area = turnedBack(area, low, high);
    frame = area - u_view;
    art = artOfLand(area);
    mask = uvec2(1u, 0u);
    wet = u_doors.x > 0.5 ? waterPlace(area, low, high) : vec2(-1.0);
  }
  vec3 drawn = art;
  if (!isBeyond && !isOthers && !isGone && mask.r < 3u && isInCircle(frame)) art = groundLaid(art, area);
  vec4 paint = wet.x >= 0.0 ? texture(u_paint, wet / u_frame) : vec4(0.0);
  art = mix(art, paint.rgb, paint.a);
  vec3 plain = mix(drawn, paint.rgb, paint.a);
  vec3 color;
  if (mask.r == 5u) {
    color = art * art * u_shadeColor;
  } else {
    Spot spot;
    if (isAir) spot = airSpot(area, frame);
    else if (mask.r == 6u && mask.g > 0u && paint.a < 0.5) spot = castSpot(area, frame, int(mask.g));
    else if (isOthers) spot = openSpot(area, frame);
    else spot = groundSpot(clamp(area, low + 0.5, high - 0.5), v_at);
    if (isBeyond) spot = withoutLamps(spot);
    spot.water = float(spot.water > 0.5) * (1.0 - paint.a);
    if (paint.a > 0.0) {
      vec4 relief = texture(u_relief, wet / u_frame);
      vec2 slope = (relief.rg - 0.5) * 2.0;
      spot.normal = normalize(mix(spot.normal, vec3(slope, sqrt(max(0.05, 1.0 - dot(slope, slope)))), paint.a));
      spot.mirror = relief.b * paint.a;
      spot.lit = mix(spot.lit, 1.0, WATER_CLEARS * paint.a);
      spot.corner = mix(spot.corner, 1.0, WATER_CLEARS * paint.a);
      spot.feet *= 1.0 - paint.a;
    }
    color = shine(art, spot, area, frame) * (1.0 - UNDER_FEET * spot.feet);
    if (isWet(mask.r) && spot.water < 0.5 && paint.a < 0.5) color = wetGround(color, max(vec3(0.0), g_light - spot.lamps * u_more.x), area, frame);
    if (!isAir && mask.r == 6u && mask.g > 0u && paint.a < 0.5 && u_castLight[int(mask.g)].a > 0.5) color = art * art;
    if (paint.a > 0.0) color += glitter(texture(u_relief, wet / u_frame).a);
  }
  if (mask.r != 5u) color += u_sunColor * shafts(v_at + u_view, v_at) * max(0.0, 1.0 - topOf(color));
  if (IS_LIGHT) { o_color = vec4(g_light * 0.5, solid); return; }
  float seen = smoothstep(0.0, 0.03, max(art.r, max(art.g, art.b)));
  color = graded(color, v_at) * seen * (isBeyond ? dimmed(farShare(past, max(low - u_view, u_view + u_frame - high))) : 1.0);
  float kept = inBlur(mask, edge);
  if (IS_SMALL) { o_color = u_gap > 0.0 ? vec4(color, solid) : vec4(color, 1.0) * kept; return; }
  float far = abs(v_at.y / u_frame.y - 0.52) * 2.0;
  float soft = smoothstep(0.62, 1.0, far) * u_air.z * kept;
  color = mix(color, texture(u_soft, v_at / u_frame).rgb, soft);
  if (edge > -STARTS_BEFORE && mask.r != 6u && !isPastCircle(v_at)) color = blurred(v_at, color, edge, past);
  float room = max(0.0, 1.0 - topOf(color));
  color += texture(u_glow, v_at / u_frame).rgb * u_more.z * seen * room * room;
  o_color = vec4(mix(plain, color, u_strength), solid);
}
`;

export { PICTURE_MAIN };
