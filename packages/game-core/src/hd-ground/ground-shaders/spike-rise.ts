/* @layer bridge-wasm @kind data */
const SPIKE_RISE = `
const float FRAMES = 27.0;
const float LOW = 3.9;
const float HIGH = 6.2;
const float OVER = 7.2;

ivec2 baseOf(ivec2 tile, int side) { return tile * 8 + (side == 0 ? ivec2(1, 7) : ivec2(5, 5)); }

float turnOf(ivec2 tile, int side) {
  float early = side == 0 ? 1.0 / 3.0 : 0.0;
  return fract(u_beat - early + (diceAt(tile * 2 + side) - 0.5) * 3.0 / FRAMES) * FRAMES;
}

float heightAt(ivec2 tile, int side) {
  float turn = turnOf(tile, side), own = (diceAt(tile * 2 + side + 91) - 0.5) * 0.4;
  if (turn < 3.0) return mix(LOW, OVER, 1.0 - pow(1.0 - turn / 3.0, 2.0)) + own;
  if (turn < 6.0) return mix(OVER, HIGH, smoothstep(3.0, 6.0, turn)) + own;
  return mix(HIGH, LOW, smoothstep(10.0, 27.0, turn)) + own;
}

vec4 bodyAt(ivec2 at, ivec2 tile, int side) {
  ivec2 from = at - baseOf(tile, side);
  int up = -from.y;
  if (abs(from.x) > 1 || up < 0 || up > 9) return vec4(0.0);
  float below = heightAt(tile, side) - float(up), cover = clamp(from.x == 0 ? below : below - 2.8, 0.0, 1.0);
  if (cover <= 0.0) return vec4(0.0);
  float lit = 0.5 + 0.5 * float(from.x) * lightAt(vec2(at)).x, turn = turnOf(tile, side);
  vec3 flank = mix(metal(1), mix(metal(2), metal(3), 0.75), clamp(lit * 1.25 - 0.1, 0.0, 1.0));
  float gleam = below < 2.0 ? 0.8 + 0.2 * smoothstep(1.5, 3.0, turn) * (1.0 - smoothstep(6.0, 11.0, turn)) : 0.4 + 0.3 * smoothstep(5.0, 2.0, below);
  vec3 color = from.x == 0 ? mix(metal(3), metal(4), gleam) : flank;
  if (up == 0) color = mix(color, metal(1), 0.55);
  return vec4(color, 1.0) * cover;
}

float slotAt(ivec2 at, ivec2 tile, int side) {
  ivec2 from = abs(at - baseOf(tile, side));
  if (from.y == 0) return from.x <= 1 ? 0.66 : from.x == 2 ? 0.3 : 0.0;
  return from.y == 1 && from.x <= 1 ? 0.3 : 0.0;
}

float shadeAt(ivec2 at, ivec2 tile, int side, vec2 light) {
  vec2 from = vec2(at - baseOf(tile, side)), way = -light;
  float along = dot(from, way), apart = abs(dot(from, vec2(way.y, -way.x))), reach = heightAt(tile, side) * 0.5;
  return along > 0.5 && along < reach + 0.5 && apart < 0.75 ? 0.3 * clamp(reach + 0.5 - along, 0.0, 1.0) : 0.0;
}

vec4 fieldAt(ivec2 at) {
  ivec2 here = at >> 3;
  float dark = 0.0;
  vec2 light = lightAt(vec2(here * 8 + 4));
  vec4 found = vec4(0.0);
  for (int down = 1; down >= -1; down -= 1) {
    for (int across = -1; across <= 1; across += 1) {
      ivec2 tile = here + ivec2(across, down);
      if (!isField(tile * 8)) continue;
      for (int side = 0; side < 2; side += 1) {
        found += (1.0 - found.a) * bodyAt(at, tile, side);
        dark = max(dark, max(slotAt(at, tile, side), shadeAt(at, tile, side, light)));
      }
    }
  }
  return vec4(found.rgb, found.a + (1.0 - found.a) * dark);
}
`;

export { SPIKE_RISE };
