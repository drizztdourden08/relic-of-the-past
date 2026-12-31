/* @layer bridge-wasm @kind data */
import { GROWTH_HEAD } from './growth-head';

const SURFACE_HEAD = `${GROWTH_HEAD}
const int FACE = 1;
const int JOINT = 2;
const int SLAB = 3;
const int PLANK = 4;
const int GAP = 5;
const int SAND = 6;
const int SMALL = 7;
const int SMALL_JOINT = 8;
const int WATERLINE = 9;
uniform sampler2D u_close;

vec4 closeAt(ivec2 at) { return texelFetch(u_close, inside(at), 0); }
int roleAt(ivec2 at) { return int(surfaceAt(at).r); }
bool isPaved(ivec2 world) { return kindAt(toArea(world)) == PAVED; }
void markPair(int pair, int level) { o_color = vec4(float(1 + (pair % 31) * 8 + level) / 255.0, float(1 + pair / 31) / 255.0, 0.0, 1.0); }
`;

export { SURFACE_HEAD };
