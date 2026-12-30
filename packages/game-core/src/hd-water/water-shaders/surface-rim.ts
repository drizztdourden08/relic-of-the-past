/* @layer bridge-wasm @kind data */
const SURFACE_RIM = `
vec3 mirrored(vec3 color, vec2 area, vec2 frame, vec2 at) {
  float far = 0.0;
  for (float up = 1.0; up <= 11.0 && far < 0.5; up += 1.0) {
    if (shoreOf(texture(u_field, (area - vec2(0.0, up)) / u_size)) < 0.0) far = up;
  }
  if (far < 0.5) return color;
  float sway = round((noise(vec2(at.x / 5.0, at.y / 2.0 - u_time * 0.9)) - 0.5) * 3.0);
  ivec2 there = ivec2(clamp(floor(frame) + vec2(sway, -2.0 * far), vec2(0.0), u_frame - 1.0));
  if (texelFetch(u_mask, there, 0).r > 2u) return color;
  vec3 thing = texelFetch(u_picture, there * textureSize(u_picture, 0) / ivec2(u_frame), 0).rgb / max(u_bright, 0.1);
  return mix(color, thing, 0.34 * inSteps(1.0 - far / 12.0, 0.0));
}

float roundShore(vec2 area, float shore) {
  if (shore > 9.0) return shore;
  float sum = shore;
  for (int at = 0; at < 8; at += 1) {
    float turn = float(at) * 0.7854;
    sum += shoreOf(texture(u_field, (area + 4.0 * vec2(cos(turn), sin(turn))) / u_size));
  }
  return max(sum / 9.0, shore - 0.7);
}

vec3 edged(vec3 color, vec2 area, vec4 field) {
  vec2 at = area + u_home;
  float shore = shoreOf(field), bank = bankOf(field);
  color *= 1.0 - 0.24 * inSteps(1.0 - smoothstep(0.0, 4.5, shore), 0.0);
  float line = roundShore(area, shore);
  float lap = sin(u_time * 0.9 + noise(at / 26.0) * 9.0) * 0.5 + 0.5;
  float ragged = noise(at / 4.0 + vec2(u_time * 0.22, -u_time * 0.16)) - 0.5;
  float wide = mix(0.35, 0.8, bank) + mix(0.7, 1.2, bank) * lap + ragged * mix(1.3, 1.7, bank);
  float broken = mix(step(0.36, noise(at / 5.5 - u_time * 0.14)), 1.0, bank);
  color = mix(color, tone(3), step(line, max(wide, 0.7 * bank)) * broken * mix(0.62, 1.0, bank) * mix(1.0, 0.7, u_room));
  float second = 3.4 + 2.6 * lap + ragged * 2.0;
  float trail = step(abs(line - second), 0.55) * step(0.48, noise(at / 6.0 - u_time * 0.12));
  return mix(color, mix(tone(2), tone(3), 0.3), trail * mix(0.5, 0.85, bank));
}

vec3 ringed(vec3 color, vec2 frame) {
  for (int number = 0; number < 16; number += 1) {
    vec4 foot = u_feet[number];
    if (foot.z <= 0.0) break;
    vec2 way = (frame - foot.xy) / vec2(foot.z, foot.z * 0.55);
    float far = length(way);
    if (far > 2.2) continue;
    if (shoreOf(texture(u_field, (foot.xy + u_view) / u_size)) < 0.5) continue;
    color *= 1.0 - 0.2 * step(far, 1.12);
    float grown = fract(u_time * 0.55 + foot.w * 0.37);
    float ring = step(abs(far - 1.0 - grown * 1.1), 0.09) * (1.0 - grown);
    float close = step(abs(far - 1.08), 0.08) * step(0.4, noise(way * 2.5 + u_time * 0.8));
    color = mix(color, tone(3), max(ring * 0.75, close * 0.7));
  }
  return color;
}
`;

export { SURFACE_RIM };
