/* @layer bridge-wasm @kind data */
import { LAMP_FALL } from './lamp-fall.constants';

const LAMP_SHARE = `
#ifndef TORCH_STEPS
#define TORCH_STEPS 30
#endif
float open(vec3 from, vec3 to, int steps) {
  float lowest = 1.0;
  for (int i = 1; i < steps; i += 1) {
    vec3 at = mix(from, to, float(i) / float(steps));
    vec4 there = texture(u_plan, at.xy / u_size);
    float above = at.z + 1.0 - there.r, beside = max(at.z + 1.0 - there.b, there.g - at.z);
    lowest = min(lowest, smoothstep(-4.0, 1.5, min(above, beside)));
    if (lowest <= 0.0) return 0.0;
  }
  return lowest;
}

float openTo(vec3 from, vec3 lamp, float reach) {
  if (reach > 0.0) return open(from, lamp, clamp(int(length(lamp.xy - from.xy)), 30, TORCH_STEPS));
  float sum = 0.0;
  for (int at = -2; at <= 2; at += 1) sum += open(from, lamp + vec3(float(at) * 9.0, abs(float(at)) * 2.0, 0.0), 30);
  return sum * 0.2;
}

float reachAhead(vec2 fromLamp, vec2 way, float lean) {
  float ahead = 0.5 + 0.5 * dot(fromLamp / max(length(fromLamp), 0.01), way);
  return mix(1.0, 0.26 + 0.74 * smoothstep(0.15, 1.0, ahead), lean);
}

float underEaves(vec3 from, vec3 normal, vec3 lamp) {
  return 1.0 - smoothstep(0.3, 0.7, normal.z) * smoothstep(1.0, 5.0, from.z - lamp.z);
}

float ownWall(vec3 from, vec3 normal, vec3 lamp, float reach) {
  return reach < 0.0 ? 0.94 * smoothstep(0.35, 0.75, normal.y) * step(from.y, lamp.y + 1.0) : 0.0;
}

float fallAt(float away, float reach) {
  float share = away * away / (reach * reach), left = 1.0 - share;
  return left * left / (1.0 + ${LAMP_FALL.toFixed(1)} * share);
}

float glowShare(vec3 from, vec3 normal, vec3 lamp, float reach) {
  vec3 toLamp = lamp - from;
  float away = length(toLamp);
  if (away >= reach) return 0.0;
  float ahead = dot(normal, toLamp / max(away, 0.01));
  return fallAt(away, reach) * clamp((ahead + 0.35) / 1.35, 0.0, 1.0) * smoothstep(-0.3, 0.04, ahead);
}

float lampShare(vec3 from, vec3 normal, vec3 lamp, float reach) {
  float glow = glowShare(from, normal, lamp, abs(reach));
  return glow <= 0.0 ? 0.0 : glow * underEaves(from, normal, lamp) * openTo(from, lamp, reach) * (1.0 - ownWall(from, normal, lamp, reach));
}
`;

export { LAMP_SHARE };
