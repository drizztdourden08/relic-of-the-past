/* @layer bridge-wasm @kind data */
const SURFACE_MIRROR = `
vec3 inWater(vec3 color, vec3 thing, float share) {
  float grey = dot(thing, vec3(0.3, 0.55, 0.15));
  vec3 own = max(mix(vec3(grey), thing, 1.35), 0.0) * vec3(0.72, 0.78, 0.86);
  return mix(color, own + tone(2) * 0.05, share);
}

float striped(vec2 at, float share) {
  float row = noise(vec2(at.x / 11.0, at.y / 1.9 - u_time * 0.8)) * 0.7 + noise(vec2(at.x / 4.0 + u_time * 0.6, at.y / 1.3)) * 0.3;
  return row < share * 1.05 ? min(0.92, share + 0.34) : share * 0.3;
}

vec4 bodyAt(vec2 frame, vec2 sway) {
  for (int at = 0; at < 16; at += 1) {
    vec4 body = u_bodies[at], outline = u_outlines[at];
    if (body.z <= 0.0) break;
    float down = frame.y - body.y, up = down / 1.1;
    vec2 there = floor(vec2(frame.x + sway.x, body.y - up + sway.y));
    if (down < 0.0 || there.y < outline.x || abs(there.x + 0.5 - body.x) > body.z + 1.0) continue;
    ivec2 cell = ivec2(there);
    if (any(lessThan(cell, ivec2(0))) || any(greaterThanEqual(cell, ivec2(u_frame)))) continue;
    if (int(texelFetch(u_mask, cell, 0).g) != int(body.w) || stampAt(cell) >= 16u) continue;
    vec3 color = texture(u_picture, (vec2(cell) + 0.5) / u_frame).rgb / max(u_bright, 0.1);
    return vec4(color, 1.0 - 0.5 * clamp(up / 34.0, 0.0, 1.0));
  }
  return vec4(0.0);
}

vec3 throughWater(vec3 color, vec2 frame, uint number, float sunk) {
  if (sunk < 0.6) return mix(tone(3), vec3(1.0), 0.25 * step(0.5, noise(vec2(frame.x * 0.6, u_time * 3.0))));
  float sway = round(sin(frame.y * 1.1 + u_time * 3.2) * 1.2 * GRAIN) / GRAIN;
  ivec2 cell = ivec2(clamp(vec2(frame.x + sway, frame.y), vec2(0.0), u_frame - 1.0));
  if (texelFetch(u_mask, cell, 0).g != number || stampAt(cell) >= 16u) return color;
  vec3 thing = texture(u_picture, (vec2(cell) + 0.5) / u_frame).rgb / max(u_bright, 0.1);
  return mix(color, thing * vec3(0.62, 0.78, 0.92) + tone(2) * 0.14, 0.42 * inSteps(1.0 - sunk / 13.0, 0.0));
}

float shoreFade(vec2 at, float far, float high) {
  if (high < 0.5) return 1.0;
  float torn = noise(vec2(at.x / 10.0, at.y / 2.2 - u_time * 0.7)) * 0.65 + noise(vec2(at.x / 3.6 + u_time * 0.5, at.y / 1.4)) * 0.35;
  return 1.0 - smoothstep(0.3, 0.95, far / (high * 2.0) + (torn - 0.5) * 0.7);
}

vec3 mirrored(vec3 color, vec2 area, vec2 frame, vec4 field) {
  vec2 at = area + u_home - u_flow * u_time;
  Swell wave = g_wave;
  wave.slope *= 1.0 - 0.72 * u_room;
  float row = sin(at.y * 1.25 + u_time * 2.1 + 5.0 * noise(at / 13.0));
  vec2 sway = vec2(round((clamp(wave.slope.x * 17.0, -3.0, 3.0) + row * 0.6) * GRAIN) / GRAIN, clamp(wave.slope.y * 6.0, -2.5, 2.5));
  float shallow = smoothstep(0.1, 0.9, field.g), calm = mix(0.82, 0.62, shallow) * (1.0 - 0.4 * u_room);
  float cloud = smoothstep(0.5, 0.8, noise((at - u_skyWay) / vec2(95.0, 46.0)));
  color = mix(color, mix(tone(4), tone(3), 0.5), 0.2 * inSteps(cloud, 0.0) * (1.0 - u_room));
  if (u_hasMirror < 0.5) return color;
  vec2 near = clamp(area + sway, vec2(0.0), u_size - 1.0);
  vec4 found = texelFetch(u_mirror, ivec2(near), 0);
  float far = round(found.r * 128.0);
  if (far > 0.5) {
    uint entry = uint(round(texelFetch(u_mirror, ivec2(near) - ivec2(0, int(far)), 0).b * 255.0));
    float fade = (1.0 - smoothstep(0.25, 1.0, far / 104.0)) * found.a * shoreFade(at, far, found.g * 255.0);
    if (entry > 0u) color = inWater(color, mirroredThing(entry, frame + near - area, far), striped(at, calm * fade));
  }
  vec4 body = bodyAt(frame, sway);
  return body.a > 0.0 ? inWater(color, body.rgb, striped(at, min(calm * 1.1, 0.9) * body.a)) : color;
}
`;

export { SURFACE_MIRROR };
