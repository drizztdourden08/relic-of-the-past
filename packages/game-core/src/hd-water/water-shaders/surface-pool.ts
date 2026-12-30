/* @layer bridge-wasm @kind data */
const SURFACE_POOL = `
const float DRIFT_S = 1.5;

vec2 currentAt(vec2 area) {
  float speed = length(u_flow);
  if (speed < 0.5) return vec2(0.0);
  float shore = shoreOf(texture(u_field, area / u_size)), near = 1.0 - smoothstep(1.0, 17.0, shore);
  vec2 slope = vec2(
    texture(u_field, (area + vec2(5.0, 0.0)) / u_size).r - texture(u_field, (area - vec2(5.0, 0.0)) / u_size).r,
    texture(u_field, (area + vec2(0.0, 5.0)) / u_size).r - texture(u_field, (area - vec2(0.0, 5.0)) / u_size).r
  );
  if (dot(slope, slope) < 0.0001) return u_flow;
  vec2 away = normalize(slope), along = vec2(-away.y, away.x);
  float turning = noise((area + u_home) / 15.0 + u_time * vec2(0.24, -0.19)) * 2.0 - 1.0;
  vec2 slid = u_flow - away * dot(u_flow, away) * near;
  return slid * (1.0 + 0.25 * near) + along * turning * speed * 0.9 * near;
}

float webAt(vec2 at) {
  vec2 bent = at + 5.0 * vec2(noise(at / 13.0 + u_time * vec2(0.31, 0.22)), noise(at / 12.0 + 37.0 - u_time * vec2(0.27, 0.33)));
  float one = noise(bent / 15.0 + u_time * vec2(0.19, -0.23)), two = noise(turned(bent, 0.9) / 12.5 + 19.0 - u_time * vec2(0.22, 0.17));
  float third = noise(turned(bent, -0.7) / 8.0 + 61.0 + u_time * vec2(-0.29, 0.21));
  return 1.0 - abs(one - two + (third - 0.5) * 0.35) * 2.4;
}

float poolHigh(vec2 at) {
  float wide = noise(turned(at, 0.3) / vec2(33.0, 14.0) + u_time * vec2(0.11, -0.15));
  float middle = noise(turned(at, -0.45) / vec2(16.0, 7.5) + u_time * vec2(-0.17, -0.23));
  float fine = noise(turned(at, 0.12) / vec2(8.5, 4.2) + u_time * vec2(0.21, 0.31));
  return wide * 0.46 + middle * 0.36 + fine * 0.18;
}

struct Pool { vec3 wave; float web; };

Pool poolAt(vec2 at) {
  float high = poolHigh(at);
  return Pool(vec3(high, poolHigh(at + vec2(2.0, 0.0)) - high, poolHigh(at + vec2(0.0, 2.0)) - high), webAt(at));
}

Pool driftingPool(vec2 area) {
  vec2 at = area + u_home, current = currentAt(area);
  if (length(u_flow) < 0.5) return poolAt(at);
  float turn = u_time / DRIFT_S, first = fract(turn), second = fract(turn + 0.5);
  Pool one = poolAt(at - current * (first - 0.5) * DRIFT_S - u_flow * floor(turn) * DRIFT_S);
  Pool two = poolAt(at - current * (second - 0.5) * DRIFT_S - u_flow * floor(turn + 0.5) * DRIFT_S);
  float share = abs(first * 2.0 - 1.0);
  vec3 wave = mix(one.wave, two.wave, share);
  float kept = 1.0 / length(vec2(share, 1.0 - share));
  wave = vec3((wave.x - 0.5) * kept + 0.5, wave.yz * kept);
  return Pool(wave, max(one.web - 0.30 * share * share, two.web - 0.30 * (1.0 - share) * (1.0 - share)));
}

Swell swellIn(Pool pool) {
  vec2 slope = pool.wave.yz + g_push.yz * 1.5;
  return Swell(clamp(pool.wave.x + g_push.x * 0.4, 0.0, 1.0), slope, clamp(dot(slope, vec2(-2.2, -5.4)), -1.0, 1.0));
}

vec3 withLight(vec3 color, float web, Swell wave, float shore) {
  float deep = smoothstep(0.0, 5.0, shore);
  float glow = inSteps(smoothstep(0.55, 0.95, web + wave.light * 0.10), 0.0) * (0.11 + 0.29 * u_veil) * deep;
  color = mix(color, mix(tone(4), tone(3), 0.4), glow);
  float line = step(0.95 - 0.05 * u_veil, web + clamp(wave.high - 0.56, -0.4, 0.05) * 0.9) * deep;
  return mix(color, tone(3), line * (0.26 + 0.50 * u_veil));
}
`;

export { SURFACE_POOL };
