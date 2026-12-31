/* @layer bridge-wasm @kind data */
import { DICE } from './dice';
import { SHADER_HEAD } from './shader-head';
import { SORTED_KIND } from './sorted-kind';

const GROWTH_HEAD = `${SHADER_HEAD}${SORTED_KIND}${DICE}
const int LITE = 0;
const int G0 = 1;
const int G1 = 2;
const int G2 = 3;
const int G3 = 4;
const int B0 = 5;
const int B1 = 6;
const int T0 = 8;
const int T1 = 9;
const int T2 = 10;
const int T3 = 11;
const int TH = 12;
const int T4 = 13;
const int DL = 14;
const int D0 = 15;
const int D1 = 16;
const int D2 = 17;
const int D3 = 18;
uniform sampler2D u_field;
uniform sampler2D u_land;
uniform usampler2D u_surface;
uniform float u_hasSand;
uniform float u_isRoom;
uniform float u_isAside;
uniform vec2 u_shift;
const int DRY = 1;

ivec2 toArea(ivec2 world) { return world - ivec2(u_home); }
vec4 fieldAt(ivec2 world) { return texelFetch(u_field, inside(toArea(world)), 0); }
int landAt(ivec2 world) { return int(texelFetch(u_land, inside(toArea(world)), 0).r * 255.0 + 0.5); }
float slowAt(ivec2 world) { return texelFetch(u_land, inside(toArea(world)), 0).g; }
uvec4 surfaceAt(ivec2 at) { return texelFetch(u_surface, inside(at), 0); }
int meadowAt(ivec2 at) { return int(surfaceAt(at).a); }
bool isSandy(ivec2 world) { return u_hasSand > 0.5 && meadowAt(toArea(world)) == DRY; }
float byteFor(int tone) { return float(tone + 1 + 32 * meadowAt(ivec2(v_at) + ivec2(u_shift))) / 255.0; }

float underAt(ivec2 world) { return texelFetch(u_land, inside(toArea(world)), 0).b; }
int footUnder(ivec2 world) {
  int mark = int(texelFetch(u_land, inside(toArea(world)), 0).a * 255.0 + 0.5);
  return mark == 0 ? -1 : world.y + mark - 1;
}

bool mayCover(ivec2 world, ivec2 root) {
  if (!stands(kindAt(toArea(world)))) return true;
  int foot = footUnder(world);
  return foot >= world.y && root.y > foot;
}

bool isHidingAt(ivec2 world) {
  int kind = kindAt(toArea(world));
  return stands(kind) || kind == LEDGE;
}

void mark(int tone, float flatness) {
  float own = byteFor(tone);
  o_color = u_isAside > 0.5 ? vec4(0.0, 0.0, own, flatness) : vec4(own, 0.0, 0.0, flatness);
}

void put(int tone) { mark(tone, 1.0); }
void putRaised(int tone) { mark(tone, 0.5); }
int toneOf(float slow) { return slow > 0.585 ? LITE : slow < 0.4 ? G1 : G0; }
bool isRimAt(ivec2 world, float soil) { return soil > 0.03 + drift(world, 6.0, 95) * 0.2; }

vec3 leaf(ivec2 at, ivec2 root, int high, int wide, float lean) {
  int up = root.y - at.y;
  if (up < 0 || up >= high) return vec3(-1.0);
  float share = float(up) / float(max(high - 1, 1));
  int across = 1;
  if (wide >= 3) across = share < 0.4 ? 3 : share < 0.8 ? 2 : 1;
  else if (wide == 2) across = share < 0.6 ? 2 : 1;
  int column = at.x - root.x - int(floor(lean * share * share + 0.5)) + (across == 3 ? 1 : 0);
  return column < 0 || column >= across ? vec3(-1.0) : vec3(share, float(column), float(across));
}
`;

export { GROWTH_HEAD };
