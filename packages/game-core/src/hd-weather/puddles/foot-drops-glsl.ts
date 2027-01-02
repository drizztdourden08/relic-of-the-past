/* @layer bridge-wasm @kind data */
const FOOT_DROPS = `
uniform vec4 u_footDrops;

float footDropsAt(vec2 point) {
  vec2 offset = floor(point) - floor(u_footDrops.xy);
  if (u_footDrops.z < 0.0 || any(greaterThan(abs(offset), vec2(15.0)))) return 0.0;
  vec2 way = normalize(vec2(mod(u_footDrops.w, 3.0), floor(u_footDrops.w / 3.0)) - 1.0);
  vec2 side = vec2(-way.y, way.x);
  float seen = 0.0;
  for (int drop = 0; drop < 3; drop++) {
    float index = float(drop), t = (u_footDrops.z + 0.5 - index) / (10.0 + index);
    if (t < 0.0 || t > 1.0) continue;
    float aside = (index - 1.0) * (1.0 + 2.8 * t);
    vec2 travel = -way * (1.0 + (5.0 + 2.0 * index) * t) + side * aside;
    travel.y -= (3.3 + index * 0.7) * 4.0 * t * (1.0 - t);
    vec2 delta = abs(offset - round(travel));
    if (max(delta.x, delta.y) < 0.5) seen = max(seen, (0.86 - index * 0.12) * (1.0 - smoothstep(0.7, 1.0, t)));
  }
  return seen;
}
`;

export { FOOT_DROPS };
