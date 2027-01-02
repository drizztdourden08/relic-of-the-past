/* @layer bridge-wasm @kind data */
import { AIR_CAST } from './air-cast.constants';
import { FEET } from './feet';
import { RECEIVE } from './receive';

const ROOM_FRAG = `#version 300 es
precision highp float;
precision highp usampler2D;
in vec2 v_at;
out vec4 o_color;
uniform sampler2D u_picture;
uniform sampler2D u_plain;
uniform usampler2D u_mask;
uniform sampler2D u_marks;
uniform sampler2D u_lamps;
uniform sampler2D u_live;
uniform sampler2D u_light;
uniform sampler2D u_casts;
uniform sampler2D u_beams;
uniform sampler2D u_glass;
uniform vec3 u_base;
uniform vec3 u_pane;
uniform float u_lampShare;
uniform float u_corners;
uniform float u_lift;
uniform float u_hasGlass;
uniform sampler2D u_added;
uniform float u_hasAdded;
uniform float u_fire;
uniform float u_hidesBeyond;
uniform float u_brightBeyond;
uniform float u_isClosing;
uniform float u_bright;
uniform float u_isFirst;
uniform vec4 u_cast[49];
uniform vec4 u_castLight[49];
uniform vec4 u_drawn;
uniform vec2 u_view;
uniform vec2 u_frame;
uniform vec2 u_size;
uniform float u_zoom;
uniform float u_time;
uniform float u_sway;
uniform float u_strength;
uniform float u_isDark;
uniform float u_ambient;
uniform float u_flames;
uniform float u_feetLine;
uniform vec4 u_slide;
uniform float u_slid;
const float GAIN = 1.2;
const float KNEE = 1.35;
const float BEND = 1.1;
const float SPILL = 0.05;
const float GLANCE = 0.035;
const float UNDER_FEET = 0.55;
const float UNDER_OVERHANG = 0.55;
const float OWN_MARKS = 48.1;
const float BEAM_ON_THINGS = 0.6;
const float FEET_CAST = 0.62;
const float MOON_ON_WHITE = 0.45;

vec3 artAt(sampler2D source, vec2 frame) {
  vec2 texels = vec2(textureSize(source, 0));
  vec2 at = frame * texels / u_frame - 0.5;
  float share = max(1.0, u_zoom * u_frame.x / texels.x);
  vec2 between = clamp((fract(at) - 0.5) * share + 0.5, 0.0, 1.0);
  return texture(source, (floor(at) + 0.5 + between) / texels).rgb;
}

${RECEIVE}
${FEET}
vec3 lampsAt(vec2 area, vec3 more) {
  float flicker = mix(0.95 + 0.03 * sin(u_time * 9.0) + 0.02 * sin(u_time * 23.0 + 1.7), 0.95, u_sway);
  return max(vec3(0.0), texture(u_lamps, area / u_size).rgb * 4.0 * texture(u_live, v_at / u_frame).a * flicker * u_flames + more) * u_lampShare;
}

vec3 softly(vec3 light) {
  return min(light, KNEE) + (1.0 - exp((KNEE - max(light, KNEE)) / BEND)) * BEND * 0.7;
}

float overhead(float roof) { return pow(1.0 - 0.68 * roof, 2.0); }

float cornered(vec2 area) {
  float openness = texture(u_marks, clamp(area, vec2(0.5), u_size - 0.5) / u_size).r;
  return mix(u_corners, 1.0, smoothstep(0.38, 0.92, openness));
}

float shelter(vec2 area, vec2 frame) {
  vec4 room = texture(u_light, area / u_size), casts = texture(u_casts, frame / u_frame);
  // Indoor ambient light has no direction. Lamps and window beams apply their own shadow masks.
  return mix(0.72, 1.0, room.g) * overhead(room.a) * (1.0 - casts.g * FEET_CAST);
}

vec3 litRoom(vec3 art, vec3 lamps, vec3 beams, float sheltered) {
  vec3 light = softly(u_base * sheltered + beams + lamps * GAIN);
  light = mix(light, min(light, vec3(1.0)), 1.0 - smoothstep(0.17, 0.25, topOf(art)));
  vec3 paint = mix(art, receive(art, lamps, 0.0), 0.3);
  vec3 cooled = mix(paint, greyOf(paint) * vec3(0.9, 0.97, 1.16), 0.7 * u_fire * smoothstep(0.0, 0.25, topOf(beams)) * (1.0 - smoothstep(0.05, 0.4, topOf(lamps))));
  vec3 lit = cooled * cooled * light + greyOf(art) * max(light - u_base, 0.0) * SPILL + beams * GLANCE * smoothstep(0.02, 0.12, topOf(art));
  float most = topOf(lit);
  if (most > 0.8) lit *= (0.8 + 0.2 * (1.0 - exp((0.8 - most) / 0.2))) / most;
  return sqrt(max(lit, 0.0));
}

float thingAt(ivec2 cell) {
  float mark = texelFetch(u_marks, clamp(cell, ivec2(0), ivec2(u_size) - 1), 0).g * 255.0;
  if (mark > FEET_MARKS * 255.0 + 0.5) return 0.0;
  return (mark > OWN_MARKS ? mark - OWN_MARKS : mark) / OWN_MARKS;
}

bool isThing(vec2 area) {
  float mark = texelFetch(u_marks, ivec2(area), 0).g * 255.0;
  return mark > OWN_MARKS && mark < FEET_MARKS * 255.0 + 0.5;
}

float thingShade(vec2 area, float mark) {
  if (mark * 255.0 > OWN_MARKS) return 0.0;
  vec2 at = area - 0.5, part = fract(at);
  ivec2 cell = ivec2(floor(at));
  return mix(mix(thingAt(cell), thingAt(cell + ivec2(1, 0)), part.x), mix(thingAt(cell + ivec2(0, 1)), thingAt(cell + 1), part.x), part.y);
}

vec3 inTheDark(vec3 plain, vec3 lamps) {
  float most = topOf(lamps);
  vec3 tint = mix(lamps / max(most, 0.001), vec3(1.0), 0.3);
  vec3 light = vec3(u_ambient) + (1.0 - u_ambient) * (1.0 - exp(most * -4.2)) * tint * 1.08;
  return min(mix(plain, receive(plain, lamps, 0.0), 1.0 - u_ambient) * light, 1.0);
}

void main() {
  vec3 game = artAt(u_picture, v_at), art = game, plain = artAt(u_plain, v_at);
  uvec2 mask = texelFetch(u_mask, ivec2(clamp(v_at, vec2(0.0), u_frame - 1.0)), 0).rg;
  vec2 area = v_at + u_view;
  if (all(greaterThanEqual(v_at, u_slide.xy)) && all(lessThan(v_at, u_slide.zw))) area.x += u_slid;
  bool isElsewhere = any(lessThan(area, vec2(0.0))) || any(greaterThanEqual(area, u_size));
  if (u_isFirst < 0.5 && isElsewhere) discard;
  bool isUndrawn = isElsewhere || any(lessThan(v_at, u_drawn.xy)) || any(greaterThanEqual(v_at, u_drawn.zw));
  if (mask.r == 4u || isUndrawn) {
    o_color = vec4(mask.r == 4u ? art : art * (1.0 - u_hidesBeyond * u_strength), 1.0);
    return;
  }
  bool isSprite = mask.r == 6u && mask.g > 0u, isGap = mask.r == 5u, isAir = isSprite && mask.g == ${AIR_CAST};
  int number = isAir ? 0 : int(mask.g);
  if (u_hasAdded > 0.5 && mask.r != 6u) {
    vec4 added = texelFetch(u_added, ivec2(area), 0) * vec4(vec3(u_bright), 1.0);
    if (added.a > 0.7 && added.a < 0.8) added.a = u_hasGlass;
    if (added.a > 0.9) plain = added.rgb;
    art = added.a > 0.9 ? added.rgb : max(vec3(0.0), art - added.rgb * step(0.3, added.a));
  }
  vec3 more = isAir ? vec3(0.0) : isSprite ? u_castLight[number].rgb : texture(u_live, v_at / u_frame).rgb * 4.0 - 2.0;
  vec2 place = isSprite && !isAir ? vec2(area.x, u_cast[number].y) : area;
  float roofMark = texelFetch(u_marks, ivec2(area), 0).a;
  bool tunnel = !isSprite && (abs(roofMark - 64.0 / 255.0) < 0.001 || abs(roofMark - 32.0 / 255.0) < 0.001);
  bool isBeyond = !isSprite && !tunnel && (isGap || roofMark > 0.5);
  float open = isSprite ? 0.92 : isBeyond ? 0.0 : 1.0;
  place = clamp(place, vec2(0.5), u_size - 0.5);
  vec3 color;
  if (u_isDark > 0.5) {
    color = inTheDark(plain, lampsAt(place, more) * open);
  } else {
    float sheltered = isSprite ? overhead(texture(u_light, place / u_size).a) : mix(1.0, shelter(area, v_at), open);
    vec3 beams = texture(u_beams, place / u_size).rgb * open * (isSprite ? 1.0 : 1.0 - 0.7 * texture(u_casts, v_at / u_frame).r);
    if (!isSprite && isThing(area)) beams *= BEAM_ON_THINGS;
    color = litRoom(art, lampsAt(place, more) * open, mix(beams, min(beams, u_base * MOON_ON_WHITE), u_fire * smoothstep(0.45, 0.8, topOf(art))), sheltered * cornered(place));
  }
  if (tunnel) {
    vec3 spill = max(vec3(0.0), lampsAt(place, more) + texture(u_beams, place / u_size).rgb - 0.01);
    color += (1.0 - smoothstep(0.01, 0.12, topOf(art))) * (roofMark * 0.6) * (1.0 - exp(-spill));
  }
  if (isBeyond) color = (u_isDark > 0.5 ? min(game, color) : mix(color, art, u_brightBeyond)) * (1.0 - u_hidesBeyond);
  if (isSprite && !isAir && u_castLight[number].a > 0.5) color = u_isDark > 0.5 ? plain : art;
  float marked = isSprite ? 0.0 : texelFetch(u_marks, ivec2(area), 0).g, fire = glowOf(marked) * u_fire * u_bright;
  float band = texture(u_marks, area / u_size).b;
  float shade = u_feetLine * max(texture(u_casts, v_at / u_frame).a, thingShade(area, marked));
  if (!isSprite && !isBeyond) color *= (1.0 - UNDER_FEET * shade) * (1.0 - UNDER_OVERHANG * band) * mix(u_isDark > 0.5 ? 1.0 : u_lift, 1.0, band);
  if (fire > 0.0) color = max(color, vec3(1.0, 0.62, 0.24) * fire * 1.5 * (0.9 + 0.07 * sin(u_time * 9.0 + area.x) + 0.05 * sin(u_time * 23.0)) + vec3(0.0, 0.25, 0.1) * fire * fire);
  if (u_hasGlass > 0.5 && !isBeyond) {
    vec3 halo = (textureLod(u_glass, area / u_size, 1.6).rgb * 0.6 + textureLod(u_glass, area / u_size, 2.8).rgb * 0.5) * u_pane;
    color += halo * halo * 0.55 * (1.0 - 0.6 * color) * smoothstep(0.02, 0.12, topOf(art));
  }
  vec4 pane = u_hasGlass > 0.5 && !isSprite ? texelFetch(u_glass, ivec2(area), 0) : vec4(0.0);
  if (pane.a > 0.0) color = mix(color, min(vec3(1.0), pane.rgb / pane.a * u_pane) * u_bright, pane.a);
  if (u_isClosing > 0.5) color *= step(0.004, topOf(game));
  o_color = vec4(mix(game, color, u_strength), 1.0);
}
`;

export { ROOM_FRAG };
