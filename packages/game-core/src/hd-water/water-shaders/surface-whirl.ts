/* @layer bridge-wasm @kind data */
const SURFACE_WHIRL = `
vec3 funnel(vec3 color, vec2 way, float reach) {
  float away = length(way), turn = atan(way.y, way.x);
  if (away > reach * 1.9) return color;
  float deep = inSteps(1.0 - smoothstep(1.0, reach * 1.15, away), 0.0);
  color = mix(color, tone(1) * 0.72, 0.9 * deep);
  float arm = sin(turn * 3.0 + log(away + 1.2) * 7.5 + u_time * 6.5);
  float thick = mix(0.35, 0.86, clamp(away / reach, 0.0, 1.0));
  float share = away < reach ? 1.0 : 0.42 * (1.0 - (away - reach) / (reach * 0.9));
  color = mix(color, mix(tone(4), tone(3), 0.5), step(thick - 0.3, arm) * share * 0.6);
  color = mix(color, tone(3), step(thick, arm) * share);
  color = mix(color, mix(tone(3), vec3(1.0), 0.7), step(0.95, arm) * step(away, reach * 0.8));
  return away < 2.4 ? tone(1) * 0.4 : color;
}

vec3 funnels(vec3 color, vec2 frame) {
  for (int at = 0; at < 4; at += 1) {
    vec4 whirl = u_whirls[at];
    if (whirl.z <= 0.0) break;
    vec2 way = (floor(frame * GRAIN) + 0.5) / GRAIN - whirl.xy;
    color = funnel(color, way * vec2(1.0, 1.22), whirl.z);
  }
  return color;
}
`;

export { SURFACE_WHIRL };
