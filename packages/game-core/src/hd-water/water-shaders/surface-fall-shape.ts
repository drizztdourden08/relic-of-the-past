/* @layer bridge-wasm @kind data */
const SURFACE_FALL_SHAPE = `
const float LIP_SPEED = 24.0;
const float PULL = 170.0;
const float LONG_WAY = 56.0;
const float SKIRT = 4.0;
struct Sheet { float top; float foot; float side; float across; float down; float rhythm; float inner; vec3 rock; };

uint entryBeside(vec2 area, float across) {
  ivec2 there = clamp(ivec2(floor(area + vec2(across, 0.0))), ivec2(0), ivec2(u_size) - 1);
  return uint(round(texelFetch(u_mirror, there, 0).b * 255.0));
}

bool isWaterEntry(uint entry) {
  return entry == 0u || entry / 16u == 7u || (texelFetch(u_kinds, ivec2(int(entry), 0), 0).r & 7u) > 0u;
}

bool isPlainWall(vec2 area, float across, float way) {
  float row = floor(area.y / 8.0) * 8.0;
  int same = 0;
  for (int turn = 0; turn < 8; turn += 1) {
    vec2 start = vec2(area.x, row + (turn < 4 ? 1.5 : 5.5));
    float far = across + way * (float(turn % 4) * 4.0 + 1.0);
    uint further = entryBeside(start, far + way * 16.0);
    if (isWaterEntry(further) || entryBeside(start, far) == further) same += 1;
  }
  return same > 6;
}

vec3 rockAt(vec2 area, float left, float right) {
  bool isLeft = left < right;
  if (u_room > 0.5 && !isPlainWall(area, isLeft ? -left : right, isLeft ? -1.0 : 1.0)) isLeft = !isLeft;
  uint entry = entryBeside(area, isLeft ? -left - 1.0 - mod(left, 16.0) : right + 1.0 + mod(right, 16.0));
  bool isWet = entry == 0u || (texelFetch(u_kinds, ivec2(int(entry), 0), 0).r & 7u) > 0u;
  return isWet ? tone(1) * 0.55 : colorOf(entry) / max(u_bright, 0.01);
}

Sheet sheetAt(vec2 area) {
  vec4 run = texelFetch(u_falls, ivec2(area), 0) * 255.0;
  vec2 part = fract(area);
  float top = run.r - 1.0 + part.y, left = run.b - SKIRT - 1.0 + part.x, right = run.a - SKIRT - part.x;
  float middle = floor((area.x + u_home.x + (right - left) * 0.5) / 8.0 + 0.5);
  return Sheet(top, run.g - part.y, min(left, right), (left - right) * 0.5, smoothstep(0.0, LONG_WAY, top), hash(vec2(middle, 3.0)), 99.0, rockAt(area, left, right));
}

float airTime(float top) {
  return (sqrt(LIP_SPEED * LIP_SPEED + 2.0 * PULL * max(top, 0.0)) - LIP_SPEED) / PULL;
}

float sheetEdge(Sheet sheet) {
  float row = sheet.across > 0.0 ? 3.0 : 11.0, fallen = airTime(sheet.top) - u_time * (0.88 + 0.24 * sheet.rhythm);
  float wide = noise(vec2(row + sheet.rhythm * 31.0, fallen * 4.2)), fine = noise(vec2(row * 2.0 + 5.0, fallen * 15.0));
  return -(0.3 + 3.4 * wide * smoothstep(0.0, 9.0, sheet.top) + 1.2 * (fine - 0.4));
}

vec3 fallTone(float level) {
  if (level < 1.0) return tone(1) * 0.92;
  if (level < 2.0) return mix(tone(1), tone(2), 0.45);
  if (level < 3.0) return mix(tone(1), tone(2), 0.85);
  if (level < 4.0) return mix(tone(2), tone(4), 0.4);
  if (level < 5.0) return mix(tone(2), tone(4), 0.95);
  if (level < 6.0) return mix(tone(4), tone(3), 0.4);
  return level < 7.0 ? mix(tone(4), tone(3), 0.85) : mix(tone(3), vec3(1.0), 0.45);
}

float lipAt(float x, Sheet sheet) {
  return u_room > 0.5 ? 0.0 : 0.5 + 5.0 * noise(vec2(x / 5.5 + sheet.rhythm * 9.0, u_time * 0.35));
}

bool isPooled(Sheet sheet, float x) {
  if (u_room > 0.5) return false;
  if (sheet.top < lipAt(x, sheet)) return true;
  float half_ = max(sheet.side + abs(sheet.across), 4.0), share = clamp(sheet.across / half_, -1.0, 1.0);
  return sheet.foot < 4.0 + 5.0 * share * share;
}
`;

export { SURFACE_FALL_SHAPE };
