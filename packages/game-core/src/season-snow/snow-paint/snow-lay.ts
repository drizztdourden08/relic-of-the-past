/* @layer bridge-wasm @kind data */
const SNOW_LAY = `
const int MOST_ROWS = 11;

Laid ashLaid(ivec2 at, vec2 world) {
  vec4 ash = snowAt(at);
  if (ash.b < 0.5) return bare();
  float thick = ash.r + (chance(ivec2(world), 71) - 0.5) * 0.3 + (drift(world, 3.2, 72) - 0.5) * 0.35;
  if (thick < 0.3) return bare();
  float veil = thick < 0.52 ? 0.38 : thick < 0.85 ? 0.62 : thick < 1.35 ? 0.84 : 0.96;
  float slope = snowAt(at - ivec2(1)).r - snowAt(at + ivec2(1)).r;
  float tone = 1.0 + clamp((ash.r - 0.5) * 1.25, 0.0, 2.6) + (drift(world, 7.0, 73) - 0.5) * 1.1 + clamp(slope * 0.9, -0.7, 0.7);
  return Laid(toneColor(int(clamp(floor(tone + 0.5), 0.0, 5.0))), veil, thick < 0.52 ? 4.0 : thick < 0.85 ? 5.0 : thick < 1.35 ? 6.0 : 7.0, true);
}

Laid snowLaid(int tone, vec3 color) { return Laid(color, 1.0, tone <= 1 ? 2.0 : 1.0, true); }

Laid sunkLaid(float row, float hide) {
  if (row <= hide) return bare();
  int tone = row - hide < 1.05 ? 1 : row - hide < 2.1 ? 2 : 3;
  return snowLaid(tone, toneColor(tone));
}

int frontTone(float below, vec4 snow) {
  float share = below / max(snow.r, 2.0);
  int tone = share < 0.3 ? 1 : share < 0.55 ? 2 : share < 0.82 ? 3 : 4;
  return snow.b > 2.5 ? max(2, tone - 1) : tone;
}

bool isSnowOver(vec4 snow, vec4 own, int up, bool isBody, float order) {
  if (snow.b < 0.5 || snow.r < 0.5 || float(up) > floor(snow.r + 0.5) - (snow.r < 1.5 ? 1.0 : 0.0) || snow.g < order - 1.5 || (isBody && snow.g <= order)) return false;
  bool isPrint = own.b > 0.5 && own.b < 1.5 && own.a > 0.5 && snow.b < 1.5 && snow.a < 0.5;
  return isBody || up <= 1 || !isPrint;
}

Laid coverLaid(ivec2 at, vec2 world, vec4 own, bool isBody, float order, vec3 color) {
  for (int up = MOST_ROWS; up >= 0; up -= 1) {
    ivec2 from = at + ivec2(0, up);
    vec4 snow = snowAt(from);
    if (!isSnowOver(snow, own, up, isBody, order)) continue;
    float below = snow.r - float(up);
    int tone = below < 1.6 ? toneOf(from, snow, world + vec2(0.0, float(up))) : frontTone(below, snow);
    if (!isBody && own.b < 0.5) tone = min(5, tone + 1);
    vec3 paint = mix(toneColor(tone), toneColor(tone + 1), g_joint * 0.62);
    if (snow.r < 2.5 && !isBody) paint = mix(paint, paint * (0.5 + color * 0.7), clamp((2.5 - snow.r) / 2.5, 0.0, 1.0) * 0.3);
    return snowLaid(tone, paint);
  }
  return bare();
}

Laid eavesLaid(ivec2 at, vec2 world, vec3 color) {
  for (int down = 1; down <= 6; down += 1) {
    vec4 snow = snowAt(at - ivec2(0, down));
    if (snow.b < 0.5) continue;
    if (snow.b < 1.5 || snow.b > 2.5 || snow.r < 3.0) return bare();
    int col = int(world.x);
    bool hasIcicle = chance(ivec2(col, int(world.y) - down), 32) < drift(vec2(world.x, 7.0), 9.0, 31) * 0.75;
    int size = hasIcicle ? 1 + int(chance(ivec2(col, 5), 33) * 4.5 * u_amount * u_amount) : 0;
    if (down <= size) return Laid((down == size ? vec3(214.0, 232.0, 250.0) : vec3(168.0, 196.0, 232.0)) / 255.0, 1.0, 1.0, true);
    if (down - size <= 1) return Laid(color * 0.72, 1.0, 0.0, true);
    return bare();
  }
  return bare();
}
`;

export { SNOW_LAY };
