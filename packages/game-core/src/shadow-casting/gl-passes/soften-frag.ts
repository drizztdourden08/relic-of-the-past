/* @layer bridge-wasm @kind data */
const SOFTEN_FRAG = `#version 300 es
precision highp float;
in vec2 v_at;
out vec4 o_light;
uniform sampler2D u_source;
uniform highp sampler2D u_surface;
uniform vec2 u_size;
const int TAPS = 20;

void main() {
  vec4 middle = texture(u_source, v_at / u_size);
  vec4 here = texelFetch(u_surface, ivec2(v_at), 0);
  float reach = 0.6 + middle.b * 96.0 * 0.075;
  vec4 sum = middle;
  float weight = 1.0;
  for (int tap = 0; tap < TAPS; tap += 1) {
    float turn = float(tap) * 2.39996;
    vec2 at = v_at + vec2(cos(turn), sin(turn)) * reach * sqrt((float(tap) + 0.5) / float(TAPS));
    if (any(lessThan(at, vec2(0.0))) || any(greaterThanEqual(at, u_size))) continue;
    vec4 there = texelFetch(u_surface, ivec2(at), 0);
    float share = step(abs(there.x - here.x), 2.5) * step(distance(there.zw, here.zw), 0.3);
    sum += texture(u_source, at / u_size) * share;
    weight += share;
  }
  sum /= weight;
  o_light = vec4(sum.r, mix(middle.g, sum.g, 0.5), sum.b, sum.a);
}
`;

export { SOFTEN_FRAG };
