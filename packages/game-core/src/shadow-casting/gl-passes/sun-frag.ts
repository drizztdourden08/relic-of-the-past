/* @layer bridge-wasm @kind data */
const SUN_FRAG = `#version 300 es
precision highp float;
in vec2 v_at;
out vec4 o_light;
uniform highp sampler2D u_surface;
uniform highp sampler2D u_plan;
uniform vec2 u_size;
uniform vec3 u_sun;
uniform float u_softness;
const int RAYS = 9;
const int STEPS = 64;
const int SIDES = 10;

vec2 planAt(vec2 at) { return texture(u_plan, at / u_size).rg; }

vec3 horizon(vec3 from, vec2 toSun, float start) {
  vec3 best = vec3(-1e3, 0.0, 0.0);
  float reach = 1.2 + 0.9 * start;
  for (int i = 0; i < STEPS; i += 1) {
    vec2 at = from.xy + toSun * reach;
    if (any(lessThan(at, vec2(0.0))) || any(greaterThan(at, u_size))) break;
    vec2 there = planAt(at);
    float slope = (there.r - from.z - 0.8) / reach;
    if (slope > best.x) best = vec3(slope, reach, there.g);
    if (from.z + reach * u_sun.z > 190.0) break;
    reach += max(0.9, reach * 0.042);
  }
  return best;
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

void main() {
  vec4 surface = texelFetch(u_surface, ivec2(v_at), 0);
  float up = sqrt(max(0.0, 1.0 - dot(surface.zw, surface.zw)));
  vec3 normal = vec3(surface.zw, up);
  float row = surface.x > 0.0 ? floor(v_at.y) + 0.5 : v_at.y;
  vec3 from = vec3(v_at.x, row + surface.x, surface.y);
  from.xy += normal.xy * 1.6;
  float lit = 0.0;
  float distance = 0.0;
  float leaves = 0.0;
  for (int ray = 0; ray < RAYS; ray += 1) {
    float turn = (float(ray) - float(RAYS - 1) * 0.5) * u_softness * 0.055;
    mat2 spin = mat2(cos(turn), sin(turn), -sin(turn), cos(turn));
    vec3 found = horizon(from, spin * u_sun.xy, fract(float(ray) * 0.618 + dot(gl_FragCoord.xy, vec2(0.7548, 0.5698))));
    float wide = 0.05 + 0.13 * u_softness;
    float open = 1.0 - smoothstep(u_sun.z - wide, u_sun.z + wide, found.x);
    lit += open;
    distance += (1.0 - open) * found.y;
    leaves += (1.0 - open) * found.z;
  }
  lit /= float(RAYS);
  o_light = vec4(lit, corner(from, normal), distance / float(RAYS) / 96.0, leaves / float(RAYS));
}
`;

export { SUN_FRAG };
