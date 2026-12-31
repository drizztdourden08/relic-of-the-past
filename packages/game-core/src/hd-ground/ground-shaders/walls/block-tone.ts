/* @layer bridge-wasm @kind data */
const BLOCK_TONE = `
const int WIDE = 1;
const int SMALL_BLOCK = 2;
const int LEFT_ALONE = 3;
const int DARKER = 5;
const int LIGHTER = 6;

float blockShade(ivec2 world, int code) {
  if (code != WIDE) return code == DARKER ? -0.32 : code == LIGHTER ? 0.32 : 0.0;
  float share = drift(world, 21.0, 630) * 0.6 + drift(world, 8.0, 631) * 0.4;
  return share < 0.34 ? -0.32 : share > 0.66 ? 0.32 : 0.0;
}

int blockTone(ivec2 world, int level, int code) {
  if (level == 0 || code == LEFT_ALONE) return level == 0 ? 0 : -1;
  float own = float(level), tone = own;
  if (code == SMALL_BLOCK) {
    if (level >= 3 && drift(world, 6.0, 635) > 0.66) tone -= 0.5;
  } else {
    float grain = chance(world, 633);
    tone += blockShade(world, code) + (grain < 0.012 ? -0.4 : grain > 0.99 ? 0.35 : 0.0) - (drift(world, 5.0, 634) > 0.8 ? 0.25 : 0.0);
  }
  return int(clamp(max(tone, own - 0.6), 0.0, 4.0) * 10.0 + 0.5);
}
`;

export { BLOCK_TONE };
