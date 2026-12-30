/* @layer bridge-wasm @kind logic */
const SURFACE_WATER = `
const float GRAIN = 2.0;
vec3 pebbles(vec3 color, vec2 frame, vec2 bend, float shallow) {
  ivec2 at = ivec2(clamp(frame + bend, vec2(0.0), u_frame - 1.0));
  uint kind = texelFetch(u_kinds, ivec2(int(texelFetch(u_entries, at, 0).r), 0), 0).r;
  bool isStone = kind > 0u && kind != 4u;
  return isStone ? mix(color, tone(int(kind)), 0.55 * smoothstep(0.86, 0.97, shallow)) : color;
}

vec3 openWater(vec2 area, vec2 frame, vec4 field) {
  vec2 at = (floor((area + u_home) * GRAIN) + 0.5) / GRAIN;
  float high = swell(at);
  vec2 slope = vec2(swell(at + vec2(2.0, 0.0)), swell(at + vec2(0.0, 2.0))) - high;
  vec2 bend = slope * 12.0;
  vec2 ragged = 9.0 * (vec2(noise(at / 11.0), noise(at / 11.0 + 31.0)) - 0.5);
  vec4 bent = texture(u_field, (area + bend + ragged) / u_size);
  float shallow = smoothstep(0.2, 0.8, bent.g + (high - 0.5) * 0.3);
  float bank = smoothstep(0.02, 0.45, bent.b);
  float shore = field.r * 24.0;
  float shade = bank * (1.0 - smoothstep(9.0, 18.0, shore + (high - 0.5) * 9.0));
  vec3 color = pebbles(mix(tone(2), tone(4), shallow), frame, bend * 0.5, bent.g);
  color = mix(color, tone(1), shade * 0.92);
  float light = clamp(dot(slope, vec2(-2.6, -5.2)), -1.0, 1.0);
  color *= 1.0 + light * mix(0.34, 0.22, shallow) + (high - 0.5) * 0.16;
  color = mix(color, tone(3), smoothstep(0.50, 0.76, high) * (1.0 - 0.7 * shade) * 0.14);
  float lines = smoothstep(0.82, 0.96, net(at));
  color = mix(color, tone(3), lines * mix(0.08, 0.26, shallow) * (1.0 - 0.6 * shade));
  float cap = smoothstep(0.62, 0.70, high) * smoothstep(0.12, 0.3, light);
  color = mix(color, tone(3), cap * 0.6 * (1.0 - 0.7 * shallow) * (1.0 - shade));
  float lap = sin(u_time * 1.1 + noise(at / 26.0) * 9.0) * 0.5 + 0.5;
  float edge = mix(0.5, 1.2, bank) + mix(0.5, 1.1, bank) * lap + noise(at / 5.0 + u_time * 0.25) - 0.5;
  float foam = 1.0 - smoothstep(edge, edge + 0.8, shore);
  float trail = smoothstep(1.2, 0.2, abs(shore - 5.0 - 3.0 * lap)) * smoothstep(0.42, 0.62, noise(at / 6.0 - u_time * 0.15));
  color = mix(color, tone(3), foam * mix(0.5, 0.96, bank));
  return mix(color, tone(2) * 1.12, trail * 0.75 * shade);
}

vec3 fallingWater(vec2 area) {
  vec2 at = area + u_home;
  float bow = noise(vec2(at.x / 9.0, 3.0)) * 9.0;
  float thick = noise(vec2(at.x / 5.0 + 0.6 * noise(at / 14.0), (at.y + bow) / 21.0 - u_time * 2.3));
  float thin = noise(vec2(at.x / 1.9, (at.y + bow) / 13.0 - u_time * 3.6));
  float body = thick * 0.62 + thin * 0.38;
  vec3 color = mix(tone(1), tone(2), smoothstep(0.25, 0.55, body));
  color = mix(color, tone(4), smoothstep(0.52, 0.74, body));
  return mix(color, tone(3), smoothstep(0.70, 0.86, body) * 0.85);
}

vec3 spray(vec3 color, vec2 area, float fall) {
  vec2 at = area + u_home;
  float above = 0.0;
  for (int step = 1; step <= 5; step += 1) {
    float far = float(step) * 3.0;
    above = max(above, texture(u_field, (area - vec2(0.0, far)) / u_size).a * (1.0 - far / 17.0));
  }
  float below = texture(u_field, (area + vec2(0.0, 5.0)) / u_size).a;
  float churn = noise(at / vec2(4.0, 3.0) + vec2(0.0, -u_time * 1.7)) * 0.6 + noise(at / 2.0 + vec2(u_time, u_time * 0.6)) * 0.4;
  float landing = above * (1.0 - fall) + fall * (1.0 - below);
  float lip = below * (1.0 - fall);
  color = mix(color, tone(3), smoothstep(0.40, 0.62, churn + landing * 0.5 - 0.28) * smoothstep(0.0, 0.5, landing) * 0.92);
  return mix(color, tone(3), lip * 0.45 * smoothstep(0.35, 0.6, churn));
}
`;

export { SURFACE_WATER };
