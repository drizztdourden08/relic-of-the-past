/* @layer bridge-wasm @kind data */
const SURFACE_WATER = `
float stoneAt(vec2 frame, vec2 bend, out int kind) {
  ivec2 at = ivec2(clamp(floor(frame) + round(bend), vec2(0.0), u_frame - 1.0));
  kind = int(texelFetch(u_kinds, ivec2(int(texelFetch(u_entries, at, 0).r), 0), 0).r);
  return kind > 0 && kind < 4 ? 1.0 : 0.0;
}

float bankOf(vec4 field) {
  return mix(smoothstep(0.02, 0.4, field.b), smoothstep(0.32, 0.6, field.b), u_room);
}

vec3 openWater(vec2 area, vec2 frame, vec4 field) {
  vec2 at = area + u_home - u_flow * u_time;
  float open = u_room > 0.5 ? 1.0 : texture(u_open, area / u_size).r, shore = shoreOf(field), bank = bankOf(field);
  Swell wave;
  float web;
  if (u_room > 0.5) { Pool pool = driftingPool(area); wave = swellIn(pool); web = pool.web; }
  else { wave = swellOf(at, open); web = net(at); }
  g_wave = wave;
  vec2 bend = wave.slope * 7.0;
  float wobble = (wave.high - 0.5) * 1.6;
  float ragged = (noise(at / 7.0 + u_time * 0.10) - 0.5) * 0.5 + (noise(at / 21.0 + 5.0 - u_time * 0.05) - 0.5) * 0.5 + (wave.high - 0.5) * 0.9;
  float shoal = texture(u_field, (area + bend * 1.6) / u_size).g;
  float shallow = inSteps(smoothstep(0.08, 0.92, shoal + ragged * (1.0 - abs(shoal * 2.0 - 1.0))), wobble);
  float under = bank * (1.0 - smoothstep(mix(5.0, 2.0, u_room), mix(20.0, 9.0, u_room), shore));
  float value = 2.45 + (wave.light * mix(3.6, 2.9, open) + (wave.high - 0.5) * 3.4) * (1.0 + 1.1 * u_veil);
  vec3 deep = stepped(tone(2) * 0.84, tone(2), mix(tone(2), tone(4), 0.6), mix(tone(4), tone(3), 0.6), floor(value));
  vec3 flats = stepped(mix(tone(2), tone(4), 0.34), mix(tone(2), tone(4), 0.92), mix(tone(4), tone(3), 0.34), mix(tone(4), tone(3), 0.72), floor(value));
  vec3 color = mix(deep, flats, shallow);
  int kind = 0;
  float stone = stoneAt(frame, bend, kind) * smoothstep(0.7, 0.95, field.g) * (1.0 - u_room);
  color = mix(color, mix(tone(2), color, 0.3), stone * 0.7);
  vec3 shade = stepped(tone(1) * 0.9, tone(1), mix(tone(1), tone(2), 0.35), mix(tone(1), tone(2), 0.7), floor(value));
  color = mix(color, shade, inSteps(under, wobble * under));
  if (u_room > 0.5) color = withLight(color, web, wave, shore);
  else color = mix(color, tone(3), step(0.90, web) * mix(0.10, 0.42, shallow) * (1.0 - under));
  float crest = step(0.14, g_push.x) * 0.22 + step(0.30, g_push.x) * 0.3;
  return mix(color, tone(3), crest);
}
`;

export { SURFACE_WATER };
