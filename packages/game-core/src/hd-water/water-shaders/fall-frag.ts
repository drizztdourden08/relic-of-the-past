/* @layer bridge-wasm @kind data */
const FALL_FRAG = `#version 300 es
precision highp float;
in vec2 v_at;
out vec4 o_color;
uniform sampler2D u_from;
uniform float u_isRoom;
const int TALLEST = 120;
const int WIDEST = 60;
const int POOL_DOWN = 44;
const int GAP = 3;
const float BASIN = 14.0;
const float ON_ITS_WAY = 60.0;
const float NO_FOOT = 255.0;

bool isFall(ivec2 at) {
  ivec2 size = textureSize(u_from, 0);
  return all(greaterThanEqual(at, ivec2(0))) && all(lessThan(at, size)) && texelFetch(u_from, at, 0).a > 0.5;
}

float runOf(ivec2 at, ivec2 way, int most) {
  int last = 0;
  for (int far = 1; far <= most; far += 1) {
    if (isFall(at + way * far)) last = far;
    else if (far - last >= GAP) break;
  }
  return float(last);
}

bool isPool(ivec2 at) {
  ivec2 size = textureSize(u_from, 0);
  return all(greaterThanEqual(at, ivec2(0))) && all(lessThan(at, size)) && texelFetch(u_from, at, 0).r > 0.4;
}

vec4 runsAt(ivec2 at) {
  float top = runOf(at, ivec2(0, -1), TALLEST), foot = runOf(at, ivec2(0, 1), TALLEST);
  bool isBorn = u_isRoom > 0.5 || isPool(at - ivec2(0, int(top) + 2)), isLanding = isPool(at + ivec2(0, int(foot) + 2));
  return vec4(top + (isBorn ? 1.0 : ON_ITS_WAY), isLanding ? foot + 1.0 : NO_FOOT, runOf(at, ivec2(-1, 0), WIDEST) + 1.0, runOf(at, ivec2(1, 0), WIDEST) + 1.0);
}

float waterRun(ivec2 at, int way) {
  for (int far = 1; far <= WIDEST; far += 1) if (!isPool(at + ivec2(way * far, 0))) return float(far);
  return float(WIDEST);
}

float belowFall(ivec2 at) {
  for (int up = 1; up <= POOL_DOWN; up += 1) if (isFall(at - ivec2(0, up))) return float(up);
  return 0.0;
}

vec4 poolAt(ivec2 at) {
  float below = belowFall(at);
  return below > 0.0 && below <= BASIN ? vec4(0.0, waterRun(at, -1), below, waterRun(at, 1)) : vec4(0.0, 0.0, below, 0.0);
}

void main() {
  ivec2 at = ivec2(v_at);
  o_color = (isFall(at) ? runsAt(at) : poolAt(at)) / 255.0;
}
`;

export { FALL_FRAG };
