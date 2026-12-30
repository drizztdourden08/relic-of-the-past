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
const float ON_ITS_WAY = 60.0;
const float NO_FOOT = 255.0;
const int SKIRT = 4;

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
  return vec4(top + (isBorn ? 1.0 : ON_ITS_WAY), isLanding ? foot + 1.0 : NO_FOOT, runOf(at, ivec2(-1, 0), WIDEST) + 1.0, runOf(at, ivec2(1, 0), WIDEST) + 1.0) + vec4(0.0, 0.0, SKIRT, SKIRT);
}

vec4 skirtAt(ivec2 at) {
  if (u_isRoom > 0.5 || isPool(at)) return vec4(0.0);
  for (int far = 1; far <= SKIRT; far += 1) {
    float aside = float(far);
    if (isFall(at + ivec2(far, 0))) return runsAt(at + ivec2(far, 0)) + vec4(0.0, 0.0, -aside, aside);
    if (isFall(at - ivec2(far, 0))) return runsAt(at - ivec2(far, 0)) + vec4(0.0, 0.0, aside, -aside);
  }
  return vec4(0.0);
}

float belowFall(ivec2 at) {
  for (int up = 1; up <= POOL_DOWN; up += 1) if (isFall(at - ivec2(0, up))) return float(up);
  return 0.0;
}

bool isWallAgain(ivec2 at) {
  float mark = texelFetch(u_from, clamp(at, ivec2(0), textureSize(u_from, 0) - 1), 0).a;
  return mark > 0.2 && mark < 0.4;
}

float wallRun(ivec2 at, int way) {
  for (int far = 1; far <= WIDEST; far += 1) {
    ivec2 there = at + ivec2(way * far, 0);
    if (!isWallAgain(there) && !isPool(there)) return float(far);
  }
  return float(WIDEST);
}

void main() {
  ivec2 at = ivec2(v_at);
  vec4 skirt = isFall(at) ? runsAt(at) : skirtAt(at);
  o_color = (skirt.r > 0.0 ? skirt : vec4(0.0, isWallAgain(at) ? wallRun(at, -1) : 0.0, belowFall(at), isWallAgain(at) ? wallRun(at, 1) : 0.0)) / 255.0;
}
`;

export { FALL_FRAG };
