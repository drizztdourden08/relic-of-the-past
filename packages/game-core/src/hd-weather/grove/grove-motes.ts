/* @layer bridge-wasm @kind data */
const GROVE_MOTES = `
vec3 motes(vec2 world, float room, float speed, float seed, float chance, float lowest) {
  vec2 cell = floor(world / room);
  vec3 sum = vec3(0.0);
  for (int y = -1; y <= 1; y += 1) {
    for (int x = -1; x <= 1; x += 1) {
      vec2 there = cell + vec2(float(x), float(y));
      if (hash(there + seed) > chance) continue;
      float t = u_time * speed * (0.6 + 0.8 * hash(there + seed + 3.0)), phase = hash(there + seed + 7.0) * 6.283;
      vec2 sway = vec2(sin(t * 0.7 + phase) * 0.6 + sin(t * 0.31 + phase * 2.0) * 0.4, cos(t * 0.53 + phase * 1.3) * 0.6 + sin(t * 0.23 + phase) * 0.4);
      vec2 at = floor((there + 0.5) * room + room * 0.62 * sway), away = floor(world) - at, off = world - at - 0.5;
      float blink = smoothstep(lowest, 1.0, 0.5 + 0.5 * sin(t * 1.9 + phase * 3.0)), steps = abs(away.x) + abs(away.y);
      sum += vec3(steps == 0.0 ? 1.0 : 0.0, steps == 1.0 ? 1.0 : 0.0, exp(-dot(off, off) / 34.0)) * blink;
    }
  }
  return sum;
}

vec3 withMotes(vec3 color, vec2 world, float beams) {
  vec3 dust = motes(world, 15.0, 0.55, 11.0, 0.6, 0.3), pollen = motes(world, 26.0, 0.8, 29.0, 0.55, 0.25);
  vec3 fire = motes(world, 58.0, 0.42, 53.0, mix(0.42, 0.8, u_night), 0.15);
  vec3 bright = mix(vec3(1.0, 0.95, 0.72), vec3(0.8, 0.92, 1.0), u_night), ember = mix(vec3(1.0, 0.86, 0.42), vec3(0.62, 1.0, 0.82), u_night);
  float inside = smoothstep(0.05, 0.6, beams) * u_open;
  color = mix(color, bright, clamp(dust.x * 0.62 * inside, 0.0, 1.0));
  color = mix(color, bright, clamp((pollen.x + pollen.y * 0.2) * 0.85 * inside, 0.0, 1.0));
  color += ember * fire.z * 0.22 * u_open;
  return mix(color, ember * 1.05, clamp((fire.x + fire.y * 0.45) * u_open, 0.0, 1.0));
}
`;

export { GROVE_MOTES };
