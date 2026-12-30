/* @layer bridge-wasm @kind data */
const SURFACE_CALM = `
float calmRing(float away, float seed, vec2 at) {
  if (away < -0.5 || away > 9.0) return 0.0;
  float found = 0.0;
  for (int turn = 0; turn < 2; turn += 1) {
    float age = fract(u_time * 0.42 + seed + 0.5 * float(turn)), reach = 0.7 + 7.0 * age;
    float broken = step(0.30 + 0.34 * age, noise(at / 3.4 + vec2(seed * 31.0, u_time * 0.35)));
    found = max(found, step(abs(away - reach), 0.5) * broken * (1.0 - age));
  }
  return found;
}

vec3 calmed(vec3 color, vec2 area, vec2 frame, vec4 field) {
  vec2 at = area + u_home;
  float ring = 0.0;
  if (texture(u_things, area / u_size).r > 0.4) ring = calmRing(shoreOf(field), hash(floor(at / 24.0)) * 0.3, at);
  for (int number = 0; number < 16; number += 1) {
    vec4 body = u_bodies[number];
    if (body.z <= 0.0) break;
    if (u_outlines[number].z > 2.0) continue;
    vec2 way = (frame - body.xy) * vec2(1.0, 2.0);
    if (abs(way.x) < 30.0 && abs(way.y) < 30.0) ring = max(ring, calmRing(length(way) - body.z * 0.9, body.w * 0.37, at));
  }
  return mix(color, mix(tone(4), tone(3), 0.6), 0.75 * inSteps(ring, 0.0));
}
`;

export { SURFACE_CALM };
