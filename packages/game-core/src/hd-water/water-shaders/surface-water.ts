/* @layer bridge-wasm @kind logic */
const SURFACE_WATER = `
vec3 stepped(vec3 low, vec3 calm, vec3 high, vec3 top, float level) {
  if (level < 0.5) return low;
  if (level < 1.5) return mix(low, calm, 0.55);
  if (level < 2.5) return calm;
  if (level < 3.5) return mix(calm, high, 0.55);
  return level < 4.5 ? high : top;
}

float stoneAt(vec2 frame, vec2 bend, out int kind) {
  ivec2 at = ivec2(clamp(floor(frame) + round(bend), vec2(0.0), u_frame - 1.0));
  kind = int(texelFetch(u_kinds, ivec2(int(texelFetch(u_entries, at, 0).r), 0), 0).r);
  return kind > 0 && kind != 4 ? 1.0 : 0.0;
}

vec3 openWater(vec2 area, vec2 frame, vec4 field) {
  vec2 at = area + u_home - u_flow * u_time;
  float open = texture(u_open, area / u_size).r;
  float high = swell(at, open);
  vec2 slope = vec2(swell(at + vec2(2.0, 0.0), open), swell(at + vec2(0.0, 2.0), open)) - high;
  vec2 bend = slope * 7.0;
  float shallow = floor(smoothstep(0.24, 0.76, texture(u_field, (area + bend) / u_size).g) * 5.0 + 0.5) / 5.0;
  float bank = mix(smoothstep(0.02, 0.4, field.b), smoothstep(0.32, 0.6, field.b), u_room), shore = field.r * 24.0;
  float light = clamp(dot(slope, vec2(-2.2, -5.4)), -1.0, 1.0);
  float value = 2.45 + light * mix(3.6, 2.9, open) + (high - 0.5) * 3.4;
  float ring = bank * step(shore + (high - 0.5) * 7.0, mix(14.0, 7.0, u_room));
  vec3 deep = stepped(tone(2) * 0.84, tone(2), mix(tone(2), tone(4), 0.6), mix(tone(4), tone(3), 0.6), floor(value));
  vec3 flat_ = stepped(mix(tone(2), tone(4), 0.62), tone(4), mix(tone(4), tone(3), 0.38), mix(tone(4), tone(3), 0.7), floor(value + 0.2));
  vec3 under = stepped(tone(1) * 0.9, tone(1), mix(tone(1), tone(2), 0.5), tone(2), floor(value));
  vec3 color = mix(mix(deep, flat_, shallow), under, ring);
  int kind = 0;
  float stone = stoneAt(frame, bend, kind) * smoothstep(0.7, 0.95, field.g) * (1.0 - u_room);
  color = mix(color, tone(kind), stone * 0.8);
  color = mix(color, tone(3), step(mix(0.90, 0.86, u_room), net(at)) * mix(mix(0.10, 0.30, shallow), 0.42 + 0.3 * u_veil, u_room) * (1.0 - ring));
  float lap = sin(u_time * 0.9 + noise(at / 26.0) * 9.0) * 0.5 + 0.5;
  float edge = mix(0.4, 1.1, bank) + mix(0.5, 1.1, bank) * lap + noise(at / 5.0 + u_time * 0.2) - 0.5;
  color = mix(color, tone(3), step(shore, max(edge + 0.4, 1.3 * bank)) * mix(0.32, 1.0, bank) * mix(1.0, 0.6, u_room));
  float trail = step(abs(shore - 6.0 - 3.0 * lap), 0.7) * step(0.5, noise(at / 6.0 - u_time * 0.12));
  return mix(color, tone(2) * 1.1, trail * 0.9 * ring);
}

vec3 fallingWater(vec2 area) {
  vec2 at = area + u_home;
  float bow = noise(vec2(at.x / 9.0, 3.0)) * 9.0;
  float thick = noise(vec2(at.x / 5.0 + 0.6 * noise(at / 14.0), (at.y + bow) / 21.0 - u_time * 2.0));
  float thin = noise(vec2(at.x / 1.9, (at.y + bow) / 13.0 - u_time * 3.0));
  float body = floor((thick * 0.62 + thin * 0.38) * 9.0 - 0.6);
  if (body < 3.0) return tone(1);
  if (body < 4.0) return mix(tone(1), tone(2), 0.6);
  if (body < 5.0) return tone(2);
  return body < 6.0 ? tone(4) : tone(3);
}

vec3 spray(vec3 color, vec2 area, float fall) {
  vec2 at = area + u_home;
  float above = 0.0;
  for (int far = 3; far <= 15; far += 3) {
    above = max(above, texture(u_field, (area - vec2(0.0, float(far))) / u_size).a * (1.0 - float(far) / 17.0));
  }
  float below = texture(u_field, (area + vec2(0.0, 5.0)) / u_size).a;
  float churn = noise(at / vec2(4.0, 3.0) + vec2(0.0, -u_time * 1.5)) * 0.6 + noise(at / 2.0 + vec2(u_time, u_time * 0.6)) * 0.4;
  float landing = above * (1.0 - fall) + fall * (1.0 - below);
  float white = step(0.78, churn + landing * 0.5) * step(0.05, landing);
  float lip = below * (1.0 - fall) * step(0.42, churn);
  return mix(color, tone(3), max(white, lip * 0.8));
}
`;

export { SURFACE_WATER };
