/* @layer bridge-wasm @kind data */
const SPLASH = `
vec2 hopOf(vec2 off, float age, float turned, float fine) {
  float hop = min(1.0, age * 2.2);
  vec2 tip = vec2(turned * 2.4, -3.4 + abs(turned) * 1.3) * hop;
  float along = clamp(dot(off, tip) / max(dot(tip, tip), 0.01), 0.25, 1.0);
  float jet = smoothstep(0.34 + fine, 0.08, length(off - tip * along)) * (1.0 - hop) * 1.5;
  vec2 bead = vec2(-turned * 1.5, -2.2) * hop + vec2(0.0, 2.6 * hop * hop);
  return vec2(jet, smoothstep(0.36 + fine, 0.1, length(off - bead)) * (1.0 - hop));
}

float splash(vec2 world) {
  vec2 cell = floor(world / LANDING_CELL);
  float beat = landingBeat(cell, u_time);
  float turn = floor(beat), age = fract(beat);
  if (!isLanding(cell, turn, u_rain)) return 0.0;
  vec2 home = landingSpot(cell, turn), off = world - home, frame = home - u_world;
  uint kind = groundKind(home);
  if (layerAt(frame) == 6u || isUpright(frame, kind)) return 0.0;
  float fine = 1.0 / u_zoom, reach = length(off * vec2(1.0, 1.9));
  vec2 hop = hopOf(off, age, (landHash(cell + turn * 3.1) - 0.5) * 1.7, fine);
  if (kind == WATER && u_waves > 0.5) return max(hop.x, hop.y);
  float bare = kind == WATER ? 1.0 : bareAt(texture(u_picture, frame / u_frame).rgb);
  float pool = kind == WATER ? 1.0 : bare * poolAt(home);
  float ring = abs(reach - mix(0.4, 3.4 + 1.4 * pool, age));
  float shown = smoothstep(0.42 + fine, 0.1, ring) * (1.0 - age) * (1.0 - age) * mix(0.12, 0.5 + 0.5 * pool, bare);
  float second = pool * smoothstep(0.4 + fine, 0.1, abs(reach - mix(-1.6, 3.0, age))) * (1.0 - age) * step(0.4, age);
  return max(max(shown, second), max(hop.x, hop.y));
}
`;

export { SPLASH };
