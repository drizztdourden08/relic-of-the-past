/* @layer bridge-wasm @kind data */
import { LAND_PAST } from '../../land-end/land-past';
import { BODY_SHADOW } from './body-shadow';
import { STANDS_AT } from './stands-at';

const CAST_FRAG = `#version 300 es
precision highp float;
precision highp usampler2D;
in vec2 v_at;
out vec4 o_shade;
uniform highp sampler2D u_surface;
uniform usampler2D u_mask;
uniform sampler2D u_picture;
uniform vec4 u_body;
uniform vec2 u_frame;
uniform float u_isTint;
uniform vec2 u_view;
uniform vec2 u_size;
uniform vec3 u_sun;
uniform vec4 u_foot;
uniform vec4 u_girth;
uniform uint u_cast;
uniform float u_share;
uniform float u_isLamp;
uniform float u_isWhole;
uniform float u_neverOn;
uniform float u_base;
uniform float u_lift;
uniform vec3 u_lamp;
uniform float u_depth;
const float FEET_FROM = -5.0;
const float FEET_FULL = -0.5;
const float FEET_BELOW[3] = float[3](1.0, 0.7, 0.3);
const float FEET_ACROSS[3] = float[3](1.0, 0.6, 0.25);
${STANDS_AT}
${LAND_PAST}
${BODY_SHADOW}
float feetAt(vec2 at) {
  float down = at.y + u_view.y - u_base;
  if (u_lift > 3.0 || down < FEET_FROM || down > 3.5 || abs(at.x + u_view.x - u_foot.x) > u_girth.x + 1.5) return 0.0;
  float best = 0.0;
  for (int below = 1; below <= 3; below += 1) {
    for (int aside = -2; aside <= 2; aside += 1) {
      float share = FEET_BELOW[below - 1] * FEET_ACROSS[abs(aside)];
      best = max(best, share * covered(at + vec2(float(aside), -float(below))));
    }
  }
  return best * smoothstep(FEET_FROM, FEET_FULL, down) * (1.0 - smoothstep(0.5, 3.0, u_lift));
}

int layerAt(vec2 at) { return int(texelFetch(u_mask, clamp(ivec2(at), ivec2(0), textureSize(u_mask, 0) - 1), 0).r); }

vec3 bodyColor() {
  vec3 sum = vec3(0.0);
  float count = 0.001;
  for (int i = 0; i < 20; i += 1) {
    vec2 at = u_body.xy + u_body.zw * (vec2(float(i % 4), float(i / 4)) + 0.5) / vec2(4.0, 5.0);
    vec3 color = texture(u_picture, (floor(at) + 0.5) / u_frame).rgb;
    float counts = covered(at) * step(0.25, max(color.r, max(color.g, color.b)));
    sum += color * counts;
    count += counts;
  }
  vec3 color = sum / count;
  float most = max(color.r, max(color.g, color.b)), least = min(color.r, min(color.g, color.b));
  return color * (0.14 + 0.4 * (most - least) / max(most, 0.01));
}

void main() {
  vec2 area = v_at + u_view, land = folded(area, u_size);
  if (distance(area, land) > 0.6 && !isPast(v_at)) discard;
  vec3 at = standsAt(land, texelFetch(u_surface, ivec2(land), 0)) + vec3(area - land, 0.0);
  float step = at.z - u_foot.z;
  if (((int(u_neverOn) >> layerAt(v_at)) & 1) == 1) discard;
  float shade = bodyShadow(at, sign(step) * max(0.0, abs(step) - 7.0));
  if (u_isTint > 0.5) {
    if (shade < 0.06) discard;
    o_shade = vec4(bodyColor(), 1.0);
    return;
  }
  float touch = 0.8 * bodyTouch(at.xy, step);
  o_shade = u_isWhole > 0.5 ? vec4(max(shade, touch * 0.7) * u_share) : vec4(shade * u_share, touch * u_share, 0.0, feetAt(v_at));
}
`;

export { CAST_FRAG };
