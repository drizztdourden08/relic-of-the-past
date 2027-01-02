/* @layer bridge-wasm @kind data */
const SNOW_TONE = `
float g_joint = 0.0;

float topOf(ivec2 at, vec4 own) {
  vec4 snow = snowAt(at);
  return snow.b < 0.5 || abs(snow.g - own.g) > 9.0 ? own.r - 0.6 : snow.r;
}

float banked(ivec2 at, vec4 own) {
  for (int step = 1; step <= 7; step += 1) {
    vec4 bank = snowAt(at + ivec2(floor(u_sun.xy * float(step) + 0.5)));
    if (bank.b > 0.5 && bank.b < 1.5 && bank.r - own.r > float(step) * u_sun.z * 0.55 + 0.3) return 1.0;
  }
  return 0.0;
}

float hill(vec2 world) {
  world.y += world.x * 0.22;
  return drift(world / vec2(2.6, 1.0), 11.0, 21) * 0.62 + drift(world / vec2(2.4, 1.0), 4.6, 22) * 0.38;
}

ivec2 sunStep() { return ivec2(floor(u_sun.xy + 0.5)); }

int printTone(ivec2 at) {
  ivec2 sun = sunStep();
  if (snowAt(at + sun).a < 0.6) return 5;
  if (snowAt(at - sun).a < 0.6) return 2;
  return snowAt(at + sun * 2).a < 0.6 ? 4 : 3;
}

float recessTone(ivec2 at, vec4 own) {
  ivec2 sun = sunStep();
  float wall = topOf(at + sun, own) - own.r, rim = own.r - topOf(at + sun, own);
  if (snowAt(at + sun).a > 0.6) return -0.9;
  return wall > 0.45 ? 0.8 : rim > 0.45 ? -0.5 : 0.0;
}

float groundTone(float tone, vec2 world, vec4 look) {
  float dune = (hill(world + vec2(2.0, 3.0)) - hill(world - vec2(2.0, 3.0))) * 2.7;
  tone += clamp(dune, -0.9, 0.8) + smoothstep(56.0, 16.0, look.b) * 0.75;
  if (int(look.r + 0.5) != PAVED) return tone;
  float worn = drift(world, 17.0, 24) * 0.6 + drift(world, 6.0, 25) * 0.4;
  g_joint = look.g > 128.0 && worn < 0.5 ? 1.0 : 0.0;
  return tone + 0.12;
}

int toneOf(ivec2 at, vec4 own, vec2 world) {
  float west = topOf(at - ivec2(1, 0), own), east = topOf(at + ivec2(1, 0), own), north = topOf(at - ivec2(0, 1), own), south = topOf(at + ivec2(0, 1), own);
  float lean = (east - west) * 0.55 + (south - north) * 0.5, far = topOf(at - ivec2(2), own) - topOf(at + ivec2(2), own);
  bool isGround = own.b < 1.5;
  float tone = 1.0 - (lean * 0.8 - far * 0.22) * (isGround ? 1.45 : 1.15);
  vec4 look = lookAt(at);
  if (isGround && own.a > 0.6) return printTone(at);
  if (isGround) {
    float moved = (own.b - 1.0) * 10.0, shade = banked(at, own);
    tone += (moved > 3.55 ? (moved - 3.6) / 1.2 * 0.9 : -smoothstep(0.4, 1.6, moved) * 0.55) + shade * 1.1;
    if (moved < 3.55 && moved > 0.3) {
      float upper = topOf(at - ivec2(1, 2), own), lower = topOf(at + ivec2(1, 2), own), slope = (lower - upper) * 0.5 + (east - west) * 0.25, crest = own.r - (north + south + upper + lower) * 0.25;
      tone = mix(tone, 1.0 - slope - clamp(crest, -0.5, 0.9) * 0.9 + shade * 0.8, smoothstep(0.3, 0.9, moved));
      return int(clamp(floor(tone + recessTone(at, own) + 0.5), 0.0, 5.0));
    }
    tone = groundTone(tone, world, look) + (snowAt(at + sunStep()).a > 0.6 ? -0.9 : 0.0);
  } else if (own.b < 2.5) {
    tone += (hill(world * 1.2 + vec2(2.0, 3.0)) - hill(world * 1.2 - vec2(2.0, 3.0))) * 1.3 - 0.3 + (look.a - 128.0) / 40.0;
  } else {
    tone += 0.15 + (drift(world, 4.0, 23) - 0.5) * 1.3 + (look.g > 128.0 ? 0.7 : 0.0);
  }
  return int(clamp(floor(tone + 0.5), 0.0, 5.0));
}
`;

export { SNOW_TONE };
