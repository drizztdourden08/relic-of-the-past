/* @layer bridge-wasm @kind data */
const LAMP_SHARE = `
float open(vec3 from, vec3 to) {
  float lowest = 1.0;
  for (int i = 1; i < 18; i += 1) {
    vec3 at = mix(from, to, float(i) / 18.0);
    float above = at.z + 1.0 - texture(u_plan, at.xy / u_size).r;
    lowest = min(lowest, smoothstep(-4.0, 1.5, above));
  }
  return lowest;
}

float reachAhead(vec2 fromLamp, vec2 way, float lean) {
  float ahead = 0.5 + 0.5 * dot(fromLamp / max(length(fromLamp), 0.01), way);
  return mix(1.0, 0.3 + 0.7 * smoothstep(0.1, 0.95, ahead), lean);
}

float underEaves(vec3 from, vec3 normal, vec3 lamp) {
  return 1.0 - smoothstep(0.3, 0.7, normal.z) * smoothstep(1.0, 5.0, from.z - lamp.z);
}

float lampShare(vec3 from, vec3 normal, vec3 lamp, float reach) {
  vec3 toLamp = lamp - from;
  float away = length(toLamp);
  if (away >= reach) return 0.0;
  float fall = 1.0 - away / reach;
  float facing = clamp((dot(normal, toLamp / max(away, 0.01)) + 0.35) / 1.35, 0.0, 1.0);
  return fall * fall * facing * underEaves(from, normal, lamp) * open(from, lamp);
}
`;

export { LAMP_SHARE };
