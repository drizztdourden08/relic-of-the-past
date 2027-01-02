/* @layer bridge-wasm @kind data */
import { LEAF_SHADE } from './leaf-shade';
import { OVERHEAD } from './overhead';
import { STANDS_AT } from './stands-at';

const SUN_FRAG = `#version 300 es
precision highp float;
in vec2 v_at;
out vec4 o_light;
uniform highp sampler2D u_surface;
uniform highp sampler2D u_plan;
uniform vec2 u_size;
uniform vec3 u_sun;
uniform float u_softness;
uniform float u_highest;
uniform float u_beyond;
uniform float u_tellsRoof;
const int RAYS = 9;
const int STEPS = 64;
const int SIDES = 10;
const float FACE_CORNER = 0.9;
${LEAF_SHADE}
const vec2 CROWN_BLUR = vec2(1.4, 3.0);
${STANDS_AT}
struct Found { float open; float reach; float leaves; };

vec4 planAt(vec2 at) { return texture(u_plan, at / u_size); }

float hides(vec4 there, float from, float reach, float wide) {
  float above = smoothstep(-wide, wide, (there.b - from - 0.8) / reach - u_sun.z);
  float below = smoothstep(-wide, wide, u_sun.z - (there.g - from) / reach);
  return above * below * smoothstep(0.5, 3.0, there.b - there.g);
}

Found toward(vec3 from, vec2 toSun, float start, float wide) {
  vec3 ground = vec3(-1e3, 0.0, 0.0), crown = vec3(0.0);
  float foliage = 0.0;
  float reach = 1.2 + 0.9 * start;
  for (int i = 0; i < STEPS; i += 1) {
    vec2 at = from.xy + toSun * reach;
    if (any(lessThan(at, vec2(-u_beyond))) || any(greaterThan(at, u_size + u_beyond))) break;
    vec4 there = planAt(at);
    float slope = (there.r - from.z - 0.8) / reach;
    if (slope > ground.x) ground = vec3(slope, reach, there.a);
    float veil = hides(there, from.z, reach, wide);
    float stride = max(0.9, reach * 0.042);
    // A ray crossing the middle of a crown passes through more leaves than a grazing ray.
    foliage += veil * there.a * stride;
    if (veil > crown.x) crown = vec3(veil, reach, there.a);
    if (from.z + reach * u_sun.z > u_highest) break;
    reach += stride;
  }
  float shut = smoothstep(u_sun.z - wide, u_sun.z + wide, ground.x);
  float high = smoothstep(10.0, 24.0, crown.y * u_sun.z);
  float veiled = crown.x * mix(1.0, leafShade(foliage), crown.z);
  bool isCrown = veiled > shut;
  return Found((1.0 - shut) * (1.0 - veiled), isCrown ? crown.y * mix(CROWN_BLUR.x, CROWN_BLUR.y, high * crown.z) : ground.y, isCrown ? crown.z : ground.z);
}

float corner(vec3 from, vec3 normal) {
  float closed = 0.0;
  float weight = 0.0;
  for (int side = 0; side < SIDES; side += 1) {
    float turn = (float(side) + 0.5) * 6.28318 / float(SIDES);
    vec2 toward = vec2(cos(turn), sin(turn));
    float share = clamp(dot(toward, normal.xy) + normal.z * 1.2, 0.0, 1.0);
    float highest = 0.0;
    float reach = 1.5;
    for (int i = 0; i < 6; i += 1) {
      float slope = (planAt(from.xy + toward * reach).r - from.z - 0.6) / (reach + 1.0);
      highest = max(highest, slope * (1.0 - reach / 26.0));
      reach *= 1.62;
    }
    closed += share * clamp(highest / (1.0 + highest), 0.0, 1.0);
    weight += share;
  }
  return 1.0 - closed / max(weight, 0.001);
}

${OVERHEAD}
float turnedTo(vec2 look) { return smoothstep(-0.32, 0.32, dot(look / max(length(look), 0.01), u_sun.xy)); }

void main() {
  vec4 surface = texelFetch(u_surface, ivec2(v_at), 0);
  float up = sqrt(max(0.0, 1.0 - dot(surface.zw, surface.zw)));
  vec3 normal = vec3(surface.zw, up);
  vec3 from = standsAt(vec2(v_at.x, surface.x > 0.0 ? floor(v_at.y) + 0.5 : v_at.y), surface);
  from.xy = clamp(from.xy + normal.xy * 1.6, vec2(0.5), u_size - 0.5);
  bool isFace = surface.x < 0.0;
  if (isFace) from.z = planAt(v_at).r + 1.0;
  float wall = 1.0 - smoothstep(0.26, 0.5, up);
  float lit = 0.0;
  float distance = 0.0;
  float leaves = 0.0;
  float wide = 0.05 + 0.13 * u_softness;
  for (int ray = 0; ray < RAYS; ray += 1) {
    float turn = (float(ray) - float(RAYS - 1) * 0.5) * u_softness * 0.055;
    mat2 spin = mat2(cos(turn), sin(turn), -sin(turn), cos(turn));
    Found found = toward(from, spin * u_sun.xy, fract(float(ray) * 0.618 + dot(gl_FragCoord.xy, vec2(0.7548, 0.5698))), wide);
    lit += found.open;
    distance += (1.0 - found.open) * found.reach;
    leaves += (1.0 - found.open) * found.leaves;
  }
  lit = lit / float(RAYS) * mix(1.0, turnedTo(normal.xy), wall);
  float roof = roofed(from);
  lit *= 1.0 - ROOF_TAKES * roof;
  o_light = vec4(lit, (isFace ? FACE_CORNER : corner(from, normal)) * (1.0 - roof), distance / float(RAYS) / 96.0, mix(leaves / float(RAYS), roof, u_tellsRoof));
}
`;

export { SUN_FRAG };
