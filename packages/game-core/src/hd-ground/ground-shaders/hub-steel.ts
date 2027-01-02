/* @layer bridge-wasm @kind data */
const HUB_STEEL = `
uniform usampler2D u_hub;
const uint HUB_OUTLINE = 1u;
const uint HUB_SPINE = 2u;
const uint HUB_BODY = 3u;
const uint HUB_FACE = 4u;

struct Steel { vec3 dark; vec3 low; vec3 middle; vec3 bright; };

vec3 steelAt(Steel steel, uint part, float lit, float far) {
  if (part == HUB_OUTLINE) return inkOf(0xcd);
  if (part == HUB_SPINE) return mix(mix(steel.low, steel.middle, 0.75 + 0.25 * lit), steel.bright, smoothstep(3.5, 7.0, far) * (0.8 + 0.2 * lit));
  if (part == HUB_BODY) return mix(steel.dark, steel.low, 0.62 + 0.38 * lit);
  if (part == HUB_FACE) return mix(steel.middle, steel.bright, 0.3);
  return lit > 0.0 ? steel.bright : mix(steel.middle, steel.low, min(1.0, -lit * 1.1));
}

vec3 hubAt(Steel steel, uint code, vec2 from, vec2 light) {
  float turn = float(code & 15u) * 0.3926991;
  return steelAt(steel, code >> 4, dot(vec2(cos(turn), sin(turn)), light), length(from));
}

float hubShade(vec2 from, vec2 light) {
  return 0.36 * (1.0 - smoothstep(5.5, 10.0, length((from + light * 1.5 - vec2(0.0, 1.5)) * vec2(1.0, 1.12))));
}
`;

export { HUB_STEEL };
