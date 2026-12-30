/* @layer bridge-wasm @kind data */
const SPLASH = `
float splash(vec2 world) {
  const float CELL = 15.0;
  vec2 cell = floor(world / CELL);
  vec2 off = world - cell * CELL;
  float beat = u_time / 0.4 + hash(cell + 3.0) * 7.0;
  float turn = floor(beat), age = fract(beat);
  if (hash(cell + turn * 1.7) > 0.55 * u_rain) return 0.0;
  off -= (vec2(hash(cell + turn), hash(cell.yx + turn * 2.3)) * 0.42 + 0.29) * CELL;
  vec2 home = world - off;
  if (layerAt(home - u_world) == 6u) return 0.0;
  float bare = bareAt(texture(u_picture, (home - u_world) / u_frame).rgb);
  float pool = bare * poolAt(home);
  float fine = 1.0 / u_zoom, reach = length(off * vec2(1.0, 1.9));
  float ring = abs(reach - mix(0.4, 3.4 + 1.4 * pool, age));
  float shown = smoothstep(0.42 + fine, 0.1, ring) * (1.0 - age) * (1.0 - age) * mix(0.12, 0.5 + 0.5 * pool, bare);
  float second = pool * smoothstep(0.4 + fine, 0.1, abs(reach - mix(-1.6, 3.0, age))) * (1.0 - age) * step(0.4, age);
  float turned = (hash(cell + turn * 3.1) - 0.5) * 1.7;
  float hop = min(1.0, age * 2.2);
  vec2 tip = vec2(turned * 2.4, -3.4 + abs(turned) * 1.3) * hop;
  float along = clamp(dot(off, tip) / max(dot(tip, tip), 0.01), 0.25, 1.0);
  float jet = smoothstep(0.34 + fine, 0.08, length(off - tip * along)) * (1.0 - hop) * 1.5;
  vec2 bead = vec2(-turned * 1.5, -2.2) * hop + vec2(0.0, 2.6 * hop * hop);
  float drop = smoothstep(0.36 + fine, 0.1, length(off - bead)) * (1.0 - hop);
  return max(max(shown, second), max(jet, drop));
}
`;

export { SPLASH };
