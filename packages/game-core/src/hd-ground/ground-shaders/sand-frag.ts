/* @layer bridge-wasm @kind data */
import { SURFACE_HEAD } from './surface-head';

const SAND_FRAG = `${SURFACE_HEAD}
const int CREST = 19;
const int SLOPE = 20;
const int BRIGHT = 21;
const int TROUGH = 22;

int blownTone(ivec2 world, float soil) {
  if (chance(world, 311) >= (1.0 - soil) * (drift(world, 7.0, 310) * 1.5 - 0.1)) return -1;
  return chance(world, 312) < 0.4 ? SLOPE : G0;
}

int lipTone(ivec2 world) {
  if (landAt(world + ivec2(0, 1)) == DIRT) return chance(world, 313) < 0.8 ? G3 : G2;
  if (landAt(world + ivec2(1, 0)) == DIRT || landAt(world - ivec2(1, 0)) == DIRT) return chance(world, 313) < 0.5 ? G2 : G1;
  if (landAt(world - ivec2(0, 1)) == DIRT) return G1;
  return landAt(world + ivec2(0, 2)) == DIRT ? (chance(world, 314) < 0.7 ? BRIGHT : CREST) : -1;
}

int rippleTone(ivec2 world, float sand) {
  float grain = chance(world, 307);
  if (grain > 0.994) return G2;
  if (grain < 0.006) return BRIGHT;
  float share = sand + (drift(world, 15.0, 308) - 0.5) * 0.9 + (drift(world, 5.0, 309) - 0.5) * 0.25;
  float calm = drift(world, 58.0, 301) * 0.6 + drift(world, 23.0, 302) * 0.4;
  float along = float(world.x) * 0.56 + float(world.y) * 1.02 + drift(world, 41.0, 303) * 30.0 + drift(world, 15.0, 304) * 7.0 + drift(world, 6.0, 305) * 1.6;
  float row = floor(along / 11.0), part = fract(along / 11.0);
  float reach = drift(ivec2(int(float(world.x) - float(world.y) * 0.5), int(row) * 37), 19.0, 306);
  float wide = 0.56 * smoothstep(0.12, 0.62, share) * smoothstep(0.12, 0.42, calm * 0.45 + reach * 0.55);
  if (wide <= 0.06) return G0;
  if (part < wide) return part < 0.1 && reach > 0.45 ? BRIGHT : CREST;
  if (part < wide + 0.1) return SLOPE;
  return wide > 0.2 && part > 0.9 ? TROUGH : G0;
}

void main() {
  ivec2 at = ivec2(v_at), world = at + ivec2(u_home);
  if (!isSandy(world)) discard;
  int kind = landAt(world), was = kindAt(at), tone = -1;
  float soil = fieldAt(world).r;
  bool isGround = was == GRASS || was == RIM || was == DIRT;
  if (!isGround || !(kind == DIRT || isGreen(kind))) discard;
  if (kind == DIRT) tone = blownTone(world, soil);
  else {
    if (soil > 0.03) tone = lipTone(world);
    if (tone < 0) tone = rippleTone(world, closeAt(at).a);
  }
  if (tone < 0) discard;
  put(tone);
}
`;

export { SAND_FRAG };
