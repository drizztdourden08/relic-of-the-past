/* @layer bridge-wasm @kind config */
const holeLifeGlsl = `
const int DUST = 0, EMBERS = 1, FROST = 2;
vec4 moteAt(vec2 at, vec2 cell, vec2 speed, float share, int salt) {
  vec2 moved = at - floor(speed * u_step);
  ivec2 home = ivec2(floor(moved / cell));
  float born = chance(home, salt), beat = fract(born * 7.0 + u_step * mix(0.008, 0.02, chance(home, salt + 1)));
  if (born > share) return vec4(0.0);
  vec2 sway = vec2(floor(sin(u_step * 0.11 + born * 40.0) * 2.5), 0.0);
  vec2 place = floor(vec2(chance(home, salt + 2), chance(home, salt + 3)) * (cell - 8.0)) + 4.0 + sway;
  vec2 off = abs(floor(moved - vec2(home) * cell) - place);
  float bright = sin(beat * 3.14159);
  return off.x + off.y < 0.5 && bright > 0.25 ? vec4(u_glint * (bright > 0.7 ? 1.0 : 0.55), 1.0) : vec4(0.0);
}
vec4 frostAt(vec2 at) {
  vec2 cell = vec2(26.0, 20.0);
  ivec2 home = ivec2(floor(at / cell));
  float born = chance(home, 61), beat = fract(born * 9.0 + u_step * 0.012);
  vec2 off = abs(floor(at - vec2(home) * cell) - floor(vec2(chance(home, 62), chance(home, 63)) * (cell - 6.0)) - 3.0);
  float size = born > 0.5 || beat > 0.3 ? -1.0 : beat > 0.1 && beat < 0.2 ? 1.0 : 0.0;
  bool lit = off.x + off.y <= size && min(off.x, off.y) < 0.5;
  return lit ? vec4(off.x + off.y < 0.5 ? u_glint : u_glint * 0.45, 1.0) : vec4(0.0);
}
vec4 lifeAt(vec2 low, vec2 high, float open) {
  if (open < 0.3) return vec4(0.0);
  if (u_life == FROST) return frostAt(low);
  if (u_life == EMBERS) {
    vec4 near = moteAt(high, vec2(31.0, 43.0), vec2(0.15, -1.1), 0.42, 71);
    return near.a > 0.0 ? near : moteAt(low, vec2(19.0, 27.0), vec2(0.08, -0.55), 0.38, 81) * vec4(0.6, 0.45, 0.4, 1.0);
  }
  return moteAt(high, vec2(37.0, 33.0), vec2(0.22, 0.16), 0.30, 91) * vec4(vec3(0.62), 1.0);
}
`;

export { holeLifeGlsl };
